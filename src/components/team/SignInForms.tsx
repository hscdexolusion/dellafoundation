"use client";

import { useActionState, useState } from "react";
import { signIn, verifyCode } from "@/app/team/actions";
import { initialFormState } from "@/lib/form-state";
import { Notice } from "@/components/FormFields";

export type SignInStage = "signed-out" | "needs-setup" | "needs-code" | "not-team";

export default function SignInForms({
  stage,
  email,
  notice,
}: {
  stage: SignInStage;
  email: string;
  notice?: string;
}) {
  if (stage === "not-team") {
    return (
      <div className="auth-box">
        <div className="small">Team area</div>
        <h2>Access not available</h2>
        <p className="muted">{notice ?? "This account is not on the team."}</p>
        <form action="/team/sign-out" method="post">
          <button type="submit" className="btn btn-primary btn-block">
            Sign out
          </button>
        </form>
      </div>
    );
  }
  if (stage === "needs-code") return <CodeForm email={email} notice={notice} />;
  return <PasswordForm email={email} notice={notice} />;
}

function PasswordForm({ email, notice }: { email: string; notice?: string }) {
  const [state, action, pending] = useActionState(signIn, initialFormState);
  const [showPassword, setShowPassword] = useState(false);
  const values = state.values ?? { email };
  return (
    <div className="auth-box">
      <div className="small">Step 1 of 2</div>
      <h2>Sign in</h2>
      <p className="muted" style={{ marginBottom: 26 }}>
        Use your team email address and password.
      </p>
      {notice ? <div className="flash">{notice}</div> : null}
      <Notice state={state} />
      <form action={action}>
        <div className="field-block">
          <label htmlFor="team-email">Email</label>
          <input id="team-email" name="email" type="email" className="input-el" autoComplete="username" placeholder="name@example.com" defaultValue={values.email} required />
        </div>
        <div className="field-block">
          <label htmlFor="team-password">Password</label>
          <div className="password-input-wrap">
            <input id="team-password" name="password" type={showPassword ? "text" : "password"} className="input-el" autoComplete="current-password" placeholder="Enter your password" required />
            <button
              type="button"
              className="password-visibility"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((visible) => !visible)}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
                  <path d="M9.9 5.2A10.8 10.8 0 0112 5c5.2 0 8.5 4.7 9 7-.2 1-1 2.3-2.2 3.5M6.2 6.2C3.9 7.7 2.4 10 2 12c.5 2.3 3.8 7 10 7 1.2 0 2.3-.2 3.3-.6" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s3.3-7 10-7 10 7 10 7-3.3 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
          {pending ? "Checking..." : "Continue"}
        </button>
      </form>
    </div>
  );
}

function CodeForm({ email, notice }: { email: string; notice?: string }) {
  const [state, action, pending] = useActionState(verifyCode, initialFormState);
  return (
    <div className="auth-box">
      <div className="small">Step 2 of 2</div>
      <h2>Enter your code</h2>
      <p className="muted" style={{ marginBottom: 26 }}>
        Open your authenticator app and enter the six-digit code for {email || "this account"}.
      </p>
      {notice ? <div className="flash">{notice}</div> : null}
      <Notice state={state} />
      <form action={action}>
        <div className="field-block">
          <label htmlFor="team-code" className="sr-only">Six-digit code</label>
          <input
            id="team-code"
            name="code"
            className="input-el otp-input"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            pattern="[0-9]{6}"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
          {pending ? "Checking..." : "Verify and sign in"}
        </button>
      </form>
      <form action="/team/sign-out" method="post" style={{ marginTop: 20 }}>
        <button type="submit" className="btn-ghost-link">Use a different account</button>
      </form>
    </div>
  );
}
