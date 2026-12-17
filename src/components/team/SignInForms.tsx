"use client";

import { useActionState } from "react";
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
          <input id="team-email" name="email" type="email" className="input-el" autoComplete="username" defaultValue={values.email} required />
        </div>
        <div className="field-block">
          <label htmlFor="team-password">Password</label>
          <input id="team-password" name="password" type="password" className="input-el" autoComplete="current-password" required />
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
