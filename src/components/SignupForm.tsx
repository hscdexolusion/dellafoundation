"use client";

import { useActionState, useEffect, useState } from "react";
import { subscribe } from "@/app/actions";
import { initialFormState } from "@/lib/form-state";
import { Honeypot, Notice, TimingField } from "@/components/FormFields";

export default function SignupForm() {
  const [state, action, pending] = useActionState(subscribe, initialFormState);
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const values = state.values ?? {};
  const errorText = state.errors?.email;

  return (
    <div>
      <form action={action} className="sub" noValidate>
        <label htmlFor="f-signup-email" className="sr-only">
          Email address
        </label>
        <input
          id="f-signup-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          defaultValue={values.email}
          className="input-el capsule-input"
          aria-invalid={errorText ? true : undefined}
          aria-describedby={errorText ? "f-signup-email-error" : undefined}
        />
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending..." : "Subscribe"}
        </button>
        <Honeypot />
        <TimingField value={startedAt} />
      </form>
      {errorText ? (
        <p id="f-signup-email-error" className="field-error">
          {errorText}
        </p>
      ) : null}
      <div style={{ marginTop: 16 }}>
        <Notice state={state} />
      </div>
      <p className="muted" style={{ fontSize: 15, marginTop: 12 }}>
        Check your email and confirm within 48 hours using the link we send. Your details are covered by our privacy policy.
      </p>
    </div>
  );
}
