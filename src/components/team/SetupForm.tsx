"use client";

import { useActionState } from "react";
import { setupVerify } from "@/app/team/actions";
import { initialFormState } from "@/lib/form-state";
import { Notice } from "@/components/FormFields";

export default function SetupForm({ factorId }: { factorId: string }) {
  const [state, action, pending] = useActionState(setupVerify, initialFormState);
  return (
    <form action={action} style={{ marginTop: 28 }}>
      <Notice state={state} />
      <input type="hidden" name="factorId" value={factorId} />
      <div className="field-block">
        <label htmlFor="setup-code">Code from your app</label>
        <input
          id="setup-code"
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
        {pending ? "Checking..." : "Turn on two-factor"}
      </button>
    </form>
  );
}
