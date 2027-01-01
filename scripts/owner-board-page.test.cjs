/**
 * The owner-board page is copied as-is onto every repo's board, so a fault in it shows up
 * only in front of the owner. These tests run the real page from its template against a
 * stubbed database (board-links).
 */
const { test, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const TEMPLATE = path.join(__dirname, "..", ".agents/skills/loop-verdict/references/owner-board-page.md");
const PAGE = /^```html\n([\s\S]*?)^```$/m.exec(fs.readFileSync(TEMPLATE, "utf8"))[1];

/** Changed the page? Raise `owner-board-version` in the template, then update both values here. */
const PUBLISHED = { version: 2, sha: "47ec86fae080be5a" };

const opened = [];
// The page keeps timers running; closing its window ends them.
afterEach(() => opened.splice(0).forEach((w) => w.close()));

/** Opens the page on a board holding these records; returns its window and the saved entries. */
async function openBoard({ cards = [], entries = [], summary = null, tab = "decisions" }) {
  const saved = [];
  const docs = (list) => ({ docs: list.map((d) => ({ data: () => d })), metadata: { fromCache: false } });
  const db = {
    collection: (name) => ({
      onSnapshot: (cb) => cb(docs(name === "cards" ? cards : entries)),
      doc: () => ({ set: async (e) => void saved.push(e) }),
    }),
    doc: () => ({ onSnapshot: (cb) => cb({ exists: !!summary, data: () => summary }) }),
  };
  const { window } = new JSDOM(PAGE, {
    url: "https://board.test/",
    runScripts: "dangerously",
    beforeParse(w) {
      w.claude = { use: async (name) => (name === "db" ? db : null) };
      w.localStorage.setItem("ob-tab", JSON.stringify(tab));
    },
  });
  opened.push(window);
  await new Promise((resolve) => setTimeout(resolve, 20));
  return { window, document: window.document, saved };
}

const links = (root) => [...root.querySelectorAll("a")].map((a) => a.getAttribute("href"));
const decision = (extra) => ({ id: "x--y", lap: "x", round: 1, kind: "decision", state: "ready", title: "Which one?", options: [{ label: "A", description: "first" }, { label: "B" }], ...extra });

test("should link every URL in card text when a field holds one", async () => {
  let n = 0;
  const planted = [];
  const url = () => (planted.push(`https://claude.ai/artifact/u${++n}`), planted.at(-1));
  const t = () => `see ${url()} first`;
  const replies = () => [{ text: t(), at: "1" }];
  const boards = [
    { cards: [decision({ title: t(), context: t(), question: t(), recommendation: t(), options: [{ label: t(), description: t() }], replies: replies() })] },
    { cards: [decision({ state: "changing", context: t() })] },
    { cards: [decision({ visual: "<p>v</p>", choices: [{ key: "k", values: ["v"] }], context: t() })] },
    { cards: [{ id: "x--j", lap: "x", round: 1, kind: "job", state: "ready", title: t(), why: t(), steps: [{ do: t(), link: url(), expect: t() }] }], entries: [{ id: "e", card: "x--j", lap: "x", round: 1, kind: "message", text: t(), at: "2" }] },
    { cards: [{ id: "x--j", lap: "x", round: 1, kind: "job", state: "ready", title: "Job", why: t(), steps: [{ do: t(), expect: t() }] }] },
    { tab: "tests", cards: [{ id: "x", lap: "x", round: 1, state: "ready", title: t(), pr: url(), preview: url(), steps: [{ try: t(), see: t() }], uncovered: t(), picked: t(), replies: replies() }] },
    { summary: { run: t(), merged: [{ title: t(), watch: t() }] } },
  ];
  const found = new Set();
  for (const board of boards) {
    const { document } = await openBoard(board);
    links(document).forEach((h) => found.add(h));
    for (const a of document.querySelectorAll("a")) assert.deepEqual([a.target, a.rel], ["_blank", "noopener"]);
  }
  // A job waiting for the agent shows its title, why and thread, not its steps.
  const hidden = boards[3].cards[0].steps[0];
  const expected = planted.filter((u) => !JSON.stringify(hidden).includes(`${u} `) && u !== hidden.link);
  assert.deepEqual(expected.filter((u) => !found.has(u)), []);
});

test("should keep the text and cut only trailing punctuation when a URL ends a sentence", async () => {
  const context = "Look (https://a.test/x), https://a.test/wiki/B_(c).\nThen [this](https://a.test/q?a=1&b=2#h)!\nNot http://a.test, javascript:alert(1) or https://.";
  const { document } = await openBoard({ cards: [decision({ context })] });
  const p = document.querySelector(".card > p");
  assert.deepEqual(links(p), ["https://a.test/x", "https://a.test/wiki/B_(c)", "https://a.test/q?a=1&b=2#h"]);
  assert.equal(p.textContent, context);
});

test("should show markup as text when card text holds HTML", async () => {
  const context = '<img src=x onerror=alert(1)> https://a.test/"><b id=bad>';
  const { document } = await openBoard({ cards: [decision({ context })] });
  assert.equal(document.querySelector("#cards img, #bad"), null);
  assert.equal(document.querySelector(".card > p").textContent, context);
});

test("should put an option's link outside its button when the description holds a URL", async () => {
  const description = "Like https://a.test/one, not https://a.test/two; again https://a.test/one";
  const { document, window, saved } = await openBoard({ cards: [decision({ options: [{ label: "A", description }] })] });
  const button = document.querySelector(".opt");
  assert.equal(button.querySelector("a"), null);
  assert.equal(button.querySelector(".see").textContent, "Like [link 1], not [link 2]; again [link 1]");
  assert.deepEqual(links(button.parentElement), ["https://a.test/one", "https://a.test/two"]);
  button.parentElement.querySelector("a").dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(document.querySelector(".opt.armed"), null);
  document.querySelector(".opt").click();
  document.querySelector(".opt").click();
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(saved[0].answer, "A");
});

test("should show the options exactly when the label asks for an answer when a card has any state", async () => {
  for (const state of ["ready", "open", undefined, "changing", "merging"]) {
    const { document } = await openBoard({ cards: [decision({ state })] });
    const asks = document.querySelector(".card .chip").textContent === "Needs your answer";
    assert.equal(document.querySelectorAll(".opt").length > 0, asks, `state ${state}`);
    assert.equal(asks, !["changing", "merging"].includes(state), `state ${state}`);
  }
});

test("should keep an unsent message when the page reloads", async () => {
  const { document, window } = await openBoard({ cards: [decision({})] });
  const ask = document.querySelector('input[placeholder^="Message the agent"]');
  ask.value = "half a thought";
  ask.dispatchEvent(new window.Event("input", { bubbles: true }));
  assert.equal(JSON.parse(window.localStorage.getItem("ob-msg:x--y")), "half a thought");
});

test("should be a complete document when a host serves the file as is", () => {
  assert.match(PAGE, /^<!DOCTYPE html>\n<html/);
  assert.match(PAGE, /<meta charset="utf-8">/);
  assert.match(PAGE, /<meta name="viewport" content="width=device-width/);
  assert.match(PAGE, /<\/body>\n<\/html>\n$/);
});

test("should raise the page version when the page changes", () => {
  const version = Number(/name="owner-board-version" content="(\d+)"/.exec(PAGE)?.[1]);
  const sha = crypto.createHash("sha256").update(PAGE).digest("hex").slice(0, 16);
  assert.deepEqual({ version, sha }, PUBLISHED, "The page changed: existing boards only pick it up when owner-board-version in owner-board-page.md goes up. Raise it, then update PUBLISHED here.");
});
