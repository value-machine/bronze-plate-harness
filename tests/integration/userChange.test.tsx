import { useState } from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import App from "@/App";
import { useAuthContext } from "@/shared/context/AuthContext";

type Session = { user: { id: string; email: string; created_at: string; is_anonymous: boolean } };
type AuthListener = (event: string, session: Session | null) => unknown;

const backend = vi.hoisted(() => ({
  listeners: new Set<(event: string, session: unknown) => unknown>(),
  session: null as unknown,
  signOutError: null as unknown,
}));

vi.mock("@/shared/services/supabaseService", () => {
  const client = {
    auth: {
      getSession: async () => ({ data: { session: backend.session }, error: null }),
      onAuthStateChange: (listener: AuthListener) => {
        backend.listeners.add(listener as never);
        void Promise.resolve().then(() => listener("INITIAL_SESSION", backend.session as Session));
        return {
          data: {
            subscription: { unsubscribe: () => backend.listeners.delete(listener as never) },
          },
        };
      },
      // With e-mail confirmation on, Supabase returns a user, no session, and sends no event.
      signUp: async () => ({
        data: { user: { ...sessionOf("ann").user, identities: [{}] }, session: null },
        error: null,
      }),
      signOut: async () => {
        if (backend.signOutError) return { error: backend.signOutError };
        await emit("SIGNED_OUT", null);
        return { error: null };
      },
    },
  };
  return { isSupabaseConfigured: () => true, getSupabase: () => client };
});

// The top bar has its own profile query; this file is about what any query can hold.
vi.mock("@/layouts/Topbar", () => ({ Topbar: () => null }));
vi.mock("@/pages/HomePage", () => ({ HomePage: () => <PersonalPage /> }));

const fetchNotes = vi.fn<() => Promise<string>>();
const saveNote = vi.fn<() => Promise<string>>();

/** Shows the cached notes without reading the signed-in user, so only the app can refresh it. */
const Notes = () => {
  // A key without the user id: the case the app has to cover for.
  const { data } = useQuery({ queryKey: ["notes"], queryFn: fetchNotes });
  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: saveNote,
    onSuccess: (saved) => queryClient.setQueryData(["notes"], saved),
  });
  const [draft, setDraft] = useState("");
  return (
    <>
      <p>notes: {data ?? "none"}</p>
      <input aria-label="draft" value={draft} onChange={(e) => setDraft(e.target.value)} />
      <button onClick={() => save.mutate()}>Save</button>
    </>
  );
};

const SignedInAs = () => {
  const { user, logout, signUp } = useAuthContext();
  return (
    <>
      <p>user: {user?.id ?? "nobody"}</p>
      <button onClick={() => void logout()}>Sign out</button>
      <button onClick={() => void signUp({ email: "ann@example.com", password: "x" })}>
        Sign up
      </button>
    </>
  );
};

const PersonalPage = () => (
  <>
    <SignedInAs />
    <Notes />
  </>
);

const sessionOf = (id: string, isAnonymous = false): Session => ({
  user: { id, email: `${id}@example.com`, created_at: "2024-01-01", is_anonymous: isAnonymous },
});

/** Delivers an auth event the way supabase-js does, also for events from another tab. */
const emit = async (event: string, session: Session | null) => {
  backend.session = session;
  await Promise.all([...backend.listeners].map((listener) => listener(event, session)));
};

const deferred = () => {
  let resolve!: (value: string) => void;
  const promise = new Promise<string>((done) => (resolve = done));
  return { promise, resolve };
};

/** Answers, and gives TanStack Query the next tick it needs to put an answer on screen. */
const answerLate = (late: ReturnType<typeof deferred>, value: string) =>
  act(async () => {
    late.resolve(value);
    await new Promise((done) => setTimeout(done, 20));
  });

const draft = () => screen.getByLabelText<HTMLInputElement>("draft");

/** Opens the app with `session`, waits for the notes and types an unsaved draft. */
const openApp = async (session: Session | null, notes = "notes of ann") => {
  backend.session = session;
  fetchNotes.mockResolvedValueOnce(notes);
  render(<App />);
  await screen.findByText(`notes: ${notes}`);
  await userEvent.type(draft(), "unsaved");
};

const expectNothingLeft = async () => {
  await screen.findByText("notes: none");
  expect(draft().value).toBe("");
};

const expectEverythingKept = () => {
  expect(screen.getByText("notes: notes of ann")).toBeInTheDocument();
  expect(draft().value).toBe("unsaved");
  expect(fetchNotes).toHaveBeenCalledTimes(1);
};

describe("when the signed-in person changes", () => {
  beforeEach(() => {
    backend.listeners.clear();
    backend.signOutError = null;
    saveNote.mockReset();
    fetchNotes.mockReset();
    // Later fetches stay pending, so anything still on screen comes from the previous person.
    fetchNotes.mockReturnValue(new Promise(() => {}));
    window.history.replaceState(null, "", "/");
  });

  // An expired session and a sign-out in another tab both arrive as this one event.
  it("should leave nothing behind when the session ends without the sign-out button", async () => {
    await openApp(sessionOf("ann"));
    await act(() => emit("SIGNED_OUT", null));
    expect(screen.getByText("user: nobody")).toBeInTheDocument();
    await expectNothingLeft();
  });

  it("should leave nothing behind when someone presses sign out", async () => {
    await openApp(sessionOf("ann"));
    await userEvent.click(screen.getByText("Sign out"));
    await screen.findByText("user: nobody");
    await expectNothingLeft();
  });

  it("should leave nothing behind when someone signs out after an unconfirmed sign-up", async () => {
    await openApp(null);
    await userEvent.click(screen.getByText("Sign up"));
    await screen.findByText("user: ann");
    await userEvent.click(screen.getByText("Sign out"));
    await screen.findByText("user: nobody");
    await expectNothingLeft();
  });

  it("should leave nothing behind when another account signs in without a sign-out", async () => {
    await openApp(sessionOf("ann"));
    await act(() => emit("SIGNED_IN", sessionOf("bob")));
    expect(screen.getByText("user: bob")).toBeInTheDocument();
    await expectNothingLeft();
  });

  it("should leave nothing behind when an anonymous user signs in to another account", async () => {
    await openApp(sessionOf("guest", true));
    await act(() => emit("SIGNED_IN", sessionOf("bob")));
    await expectNothingLeft();
  });

  it("should ignore a late query answer when it was requested for the previous person", async () => {
    const late = deferred();
    backend.session = sessionOf("ann");
    fetchNotes.mockReturnValueOnce(late.promise);
    render(<App />);
    await screen.findByText("user: ann");
    await waitFor(() => expect(fetchNotes).toHaveBeenCalledTimes(1));
    await act(() => emit("SIGNED_IN", sessionOf("bob")));
    await answerLate(late, "notes of ann");
    await expectNothingLeft();
  });

  it("should ignore a late save when it was started by the previous person", async () => {
    const late = deferred();
    saveNote.mockReturnValueOnce(late.promise);
    await openApp(sessionOf("ann"));
    await userEvent.click(screen.getByText("Save"));
    await act(() => emit("SIGNED_IN", sessionOf("bob")));
    await answerLate(late, "saved by ann");
    await expectNothingLeft();
  });
});

describe("when the person stays the same", () => {
  beforeEach(() => {
    backend.listeners.clear();
    backend.signOutError = null;
    fetchNotes.mockReset();
    fetchNotes.mockReturnValue(new Promise(() => {}));
    window.history.replaceState(null, "", "/");
  });

  it.each(["TOKEN_REFRESHED", "SIGNED_IN", "USER_UPDATED"])(
    "should keep data and unsaved input when %s arrives for the same user",
    async (event) => {
      await openApp(sessionOf("ann"));
      await act(() => emit(event, sessionOf("ann")));
      expectEverythingKept();
    }
  );

  it("should keep data and unsaved input when an anonymous user signs up", async () => {
    await openApp(sessionOf("ann", true));
    await act(() => emit("USER_UPDATED", sessionOf("ann")));
    expect(screen.getByText("user: ann")).toBeInTheDocument();
    expectEverythingKept();
  });

  it("should keep data and unsaved input when a visitor signs in for the first time", async () => {
    await openApp(null);
    await act(() => emit("SIGNED_IN", sessionOf("ann")));
    expect(screen.getByText("user: ann")).toBeInTheDocument();
    expectEverythingKept();
  });

  it("should fetch once when the page loads with an existing session", async () => {
    await openApp(sessionOf("ann"));
    expect(screen.getByText("user: ann")).toBeInTheDocument();
    expectEverythingKept();
  });

  it("should keep data and unsaved input when signing out fails", async () => {
    await openApp(sessionOf("ann"));
    backend.signOutError = { message: "Network error" };
    await userEvent.click(screen.getByText("Sign out"));
    await act(async () => {});
    expect(screen.getByText("user: ann")).toBeInTheDocument();
    expectEverythingKept();
  });
});
