"use client";

import { useActionState, useEffect, useState } from "react";
import { submitInterest } from "@/app/actions";
import { initialFormState } from "@/lib/form-state";
import { site, type InterestValue } from "@/lib/site";
import { Consent, Field, Honeypot, Notice, TextArea, TimingField } from "@/components/FormFields";

export default function InterestForm({ defaultInterest }: { defaultInterest?: InterestValue }) {
  const [state, action, pending] = useActionState(submitInterest, initialFormState);
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const values = state.values ?? {};
  const errors = state.errors ?? {};
  const selected = values.interest || defaultInterest || "";

  return (
    <form action={action} className="form-panel" noValidate>
      <Notice state={state} />
      <fieldset className="radio-group">
        <legend>How would you like to get involved?</legend>
        {site.interests.map((option) => (
          <label key={option.value} className="radio-pill">
            <input type="radio" name="interest" value={option.value} defaultChecked={selected === option.value} />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>
      {errors.interest ? <p className="field-error" style={{ marginTop: -8, marginBottom: 20 }}>{errors.interest}</p> : null}
      <Field label="Name" name="name" autoComplete="name" defaultValue={values.name} error={errors.name} />
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={values.email} error={errors.email} />
      <TextArea label="Anything you would like us to know (optional)" name="message" defaultValue={values.message} error={errors.message} />
      <Consent defaultChecked={values.privacy === "on"} error={errors.privacy} />
      <Honeypot />
      <TimingField value={startedAt} />
      <div className="submit-row">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending..." : "Express interest"}
        </button>
      </div>
    </form>
  );
}
