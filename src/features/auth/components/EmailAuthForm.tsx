import { useState } from "react";
import { Alert } from "@/components/common/Alert";
import { Button } from "@/components/common/Button";
import { FormField } from "@/components/common/FormField";
import {
  SegmentedControl,
  type SegmentedControlOption,
} from "@/components/common/SegmentedControl";
import { useAuthContext } from "@/shared/context/AuthContext";
import { useAuthRedirect } from "@/features/auth/hooks/useAuthRedirect";
import { PASSWORD_RESET_SENT_MESSAGE } from "@/features/auth/types/authMessages";
import { useEmailAuthValidation } from "@/features/auth/hooks/useEmailAuthValidation";
import type { LoginCredentials, SignUpCredentials } from "@/features/auth/types/auth.types";
import { formInlineAlertClassName, formStackSpacing } from "@/shared/theme/appViewLayout";
import { cn } from "@/shared/utils/cn";

type EmailAuthMode = "sign-in" | "sign-up" | "forgot-password";

const MODE_OPTIONS: SegmentedControlOption<EmailAuthMode>[] = [
  { value: "sign-in", label: "Sign in" },
  { value: "sign-up", label: "Sign up" },
];

const textLinkClassName = "text-xs text-primary hover:underline";

const getSubmitLabel = (mode: EmailAuthMode, loading: boolean): string => {
  if (loading) return "Please wait…";
  if (mode === "forgot-password") return "Send reset link";
  if (mode === "sign-up") return "Create account";
  return "Sign in with email";
};

interface ModeLinkProps {
  mode: EmailAuthMode;
  onModeChange: (mode: EmailAuthMode) => void;
}

/** "Forgot password?" under sign-in, "Back to sign in" under forgot-password. */
const ModeLink = ({ mode, onModeChange }: ModeLinkProps) => {
  if (mode === "sign-up") return null;
  const isForgotMode = mode === "forgot-password";
  return (
    <div className={isForgotMode ? "mt-1" : "mt-1 text-right"}>
      <button
        type="button"
        onClick={() => onModeChange(isForgotMode ? "sign-in" : "forgot-password")}
        className={textLinkClassName}
      >
        {isForgotMode ? "Back to sign in" : "Forgot password?"}
      </button>
    </div>
  );
};

interface EmailAuthFormProps {
  authDisabled?: boolean;
}

export const EmailAuthForm = ({ authDisabled = false }: EmailAuthFormProps) => {
  const { login, signUp, requestPasswordReset, loading, clearAuthError } = useAuthContext();
  const { validateEmailField, validatePasswordField } = useEmailAuthValidation();
  const resetRedirect = useAuthRedirect();
  const [mode, setMode] = useState<EmailAuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const isForgotMode = mode === "forgot-password";

  const clearMessages = () => {
    setValidationError(null);
    setSuccessMessage(null);
    clearAuthError();
  };

  const handleModeChange = (newMode: EmailAuthMode) => {
    setMode(newMode);
    clearMessages();
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (authDisabled) return;
    clearMessages();

    const fieldError =
      validateEmailField(email) ?? (isForgotMode ? null : validatePasswordField(password));
    if (fieldError) {
      setValidationError(fieldError);
      return;
    }

    if (isForgotMode) {
      if (await requestPasswordReset(email)) setSuccessMessage(PASSWORD_RESET_SENT_MESSAGE);
      return;
    }

    resetRedirect();
    const credentials: LoginCredentials & SignUpCredentials = { email: email.trim(), password };
    await (mode === "sign-up" ? signUp(credentials) : login(credentials));
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {!isForgotMode && (
        <SegmentedControl
          options={MODE_OPTIONS}
          value={mode}
          onValueChange={handleModeChange}
          className={formStackSpacing.sectionBelow}
        />
      )}

      {validationError && (
        <Alert variant="destructive" className={formInlineAlertClassName}>
          {validationError}
        </Alert>
      )}

      {successMessage && (
        <Alert variant="success" className={formInlineAlertClassName}>
          {successMessage}
        </Alert>
      )}

      <FormField
        label="Email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
        autoComplete="email"
        containerClassName="mt-2"
      />

      {!isForgotMode && (
        <FormField
          label="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
          containerClassName="mt-3"
        />
      )}

      <ModeLink mode={mode} onModeChange={handleModeChange} />

      <Button
        type="submit"
        className={cn("w-full", formStackSpacing.sectionAbove)}
        disabled={loading || authDisabled}
      >
        {getSubmitLabel(mode, loading)}
      </Button>

      {mode === "sign-up" && (
        <p className="mt-2 text-xs leading-snug text-muted-foreground">
          By creating an account you agree to our terms of service.
        </p>
      )}
    </form>
  );
};
