export function formatWhen(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Accra",
  }).format(new Date(iso));
}

export function typeLabel(kind: "contact" | "interest", interest: string | null): string {
  if (kind === "contact") return "Contact";
  if (!interest) return "Involvement";
  return interest.charAt(0).toUpperCase() + interest.slice(1);
}

/** Converts a stored UTC timestamp to the value a datetime-local input expects. Ghana is UTC all year, so no offset is needed. */
export function toDateTimeLocal(iso: string | null | undefined): string {
  return iso ? iso.slice(0, 16) : "";
}
