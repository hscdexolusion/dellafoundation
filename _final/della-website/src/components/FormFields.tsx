import Link from "next/link";
import type { FormState } from "@/lib/form-state";

export function Field({
  label,
  name,
  type = "text",
  error,
  defaultValue,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  defaultValue?: string;
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        className="input-el"
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextArea({
  label,
  name,
  error,
  defaultValue,
}: {
  label: string;
  name: string;
  error?: string;
  defaultValue?: string;
}) {
  const id = `f-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        name={name}
        className="input-el area"
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Consent({ defaultChecked, error }: { defaultChecked?: boolean; error?: string }) {
  return (
    <div>
      <label className="consent">
        <input type="checkbox" name="privacy" defaultChecked={defaultChecked} aria-invalid={error ? true : undefined} />
        <span>
          I agree that Della Foundation may use these details to reply, as set out in the{" "}
          <Link href="/privacy-policy">privacy policy</Link>.
        </span>
      </label>
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}

/** Hidden to people, but simple bots fill it in. A filled value is treated as automated. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function TimingField({ value }: { value: number }) {
  return <input type="hidden" name="startedAt" value={value} />;
}

export function Notice({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <div className={`notice ${state.ok ? "notice-ok" : "notice-error"}`} role={state.ok ? "status" : "alert"}>
      {state.message}
    </div>
  );
}
