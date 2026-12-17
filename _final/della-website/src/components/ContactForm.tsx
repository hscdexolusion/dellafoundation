"use client";

import { useActionState, useEffect, useState } from "react";
import { submitContact } from "@/app/actions";
import { initialFormState } from "@/lib/form-state";
import { Consent, Field, Honeypot, Notice, TextArea, TimingField } from "@/components/FormFields";

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialFormState);
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const values = state.values ?? {};
  const errors = state.errors ?? {};

  return (
    <form action={action} className="form-panel" noValidate>
      <Notice state={state} />
      <Field label="Name" name="name" autoComplete="name" defaultValue={values.name} error={errors.name} />
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={values.email} error={errors.email} />
      <TextArea label="Message" name="message" defaultValue={values.message} error={errors.message} />
      <Consent defaultChecked={values.privacy === "on"} error={errors.privacy} />
      <Honeypot />
      <TimingField value={startedAt} />
      <div className="submit-row">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}
