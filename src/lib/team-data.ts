import "server-only";
import { serviceDb } from "@/lib/db";

export type Kind = "contact" | "interest";
export type StatusFilter = "all" | "new" | "handled";
export type AuditAction =
  | "view_submission"
  | "mark_handled"
  | "mark_new"
  | "save_note"
  | "export_subscribers"
  | "create_post"
  | "edit_post"
  | "publish_post"
  | "unpublish_post"
  | "delete_post";

const TABLE = { contact: "contact_messages", interest: "interest_submissions" } as const;
const KINDS: Kind[] = ["contact", "interest"];
const PENDING_WINDOW_MS = 48 * 60 * 60 * 1000;

export function isKind(value: string): value is Kind {
  return value === "contact" || value === "interest";
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

/** Keeps only plain characters, so search input cannot change the query structure. */
export function cleanSearch(value: string): string {
  return value.replace(/[^A-Za-z0-9@._\- ]/g, "").trim().slice(0, 80);
}

export type SubmissionRow = {
  id: string;
  kind: Kind;
  name: string;
  email: string;
  created_at: string;
  handled: boolean;
  interest: string | null;
};

export type SubmissionDetail = SubmissionRow & {
  message: string;
  handled_at: string | null;
  note: string | null;
};

export async function listSubmissions(status: StatusFilter, q: string): Promise<SubmissionRow[]> {
  const db = serviceDb();
  const term = cleanSearch(q);
  const rows: SubmissionRow[] = [];

  for (const kind of KINDS) {
    let query = db.from(TABLE[kind]).select("*").order("created_at", { ascending: false }).limit(200);
    if (status !== "all") query = query.eq("handled", status === "handled");
    if (term) query = query.or(`name.ilike.%${term}%,email.ilike.%${term}%`);
    const { data, error } = await query;
    if (error) throw new Error(`list ${kind} failed`);
    for (const r of data ?? []) {
      rows.push({
        id: String(r.id),
        kind,
        name: String(r.name),
        email: String(r.email),
        created_at: String(r.created_at),
        handled: Boolean(r.handled),
        interest: r.interest ? String(r.interest) : null,
      });
    }
  }
  return rows.sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 200);
}

export async function getSubmission(kind: Kind, id: string): Promise<SubmissionDetail | null> {
  const { data, error } = await serviceDb().from(TABLE[kind]).select("*").eq("id", id).maybeSingle();
  if (error) throw new Error("read submission failed");
  if (!data) return null;
  return {
    id: String(data.id),
    kind,
    name: String(data.name),
    email: String(data.email),
    message: String(data.message),
    created_at: String(data.created_at),
    handled: Boolean(data.handled),
    handled_at: data.handled_at ? String(data.handled_at) : null,
    note: data.note ? String(data.note) : null,
    interest: data.interest ? String(data.interest) : null,
  };
}

export async function setHandled(kind: Kind, id: string, handled: boolean): Promise<void> {
  const { error } = await serviceDb()
    .from(TABLE[kind])
    .update({ handled, handled_at: handled ? new Date().toISOString() : null })
    .eq("id", id);
  if (error) throw new Error("update status failed");
}

export async function saveNote(kind: Kind, id: string, note: string): Promise<void> {
  const { error } = await serviceDb().from(TABLE[kind]).update({ note: note || null }).eq("id", id);
  if (error) throw new Error("save note failed");
}

export async function countNew(): Promise<number> {
  let total = 0;
  for (const kind of KINDS) {
    const { count, error } = await serviceDb()
      .from(TABLE[kind])
      .select("id", { count: "exact", head: true })
      .eq("handled", false);
    if (error) throw new Error("count failed");
    total += count ?? 0;
  }
  return total;
}

/** Writes a record of a sensitive action. If the record cannot be written, the action fails. */
export async function audit(userId: string, action: AuditAction, target: string): Promise<void> {
  const { error } = await serviceDb().from("audit_log").insert({ team_user_id: userId, action, target });
  if (error) throw new Error("audit write failed");
}

export type SubscriberRow = { email: string; when: string };

export async function listSubscribers(view: "confirmed" | "pending"): Promise<SubscriberRow[]> {
  const db = serviceDb();
  if (view === "confirmed") {
    const { data, error } = await db
      .from("subscribers")
      .select("email,confirmed_at")
      .not("confirmed_at", "is", null)
      .order("confirmed_at", { ascending: false })
      .limit(1000);
    if (error) throw new Error("list subscribers failed");
    return (data ?? []).map((r) => ({ email: String(r.email), when: String(r.confirmed_at) }));
  }
  const cutoff = new Date(Date.now() - PENDING_WINDOW_MS).toISOString();
  const { data, error } = await db
    .from("subscribers")
    .select("email,created_at")
    .is("confirmed_at", null)
    .gte("created_at", cutoff)
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) throw new Error("list pending failed");
  return (data ?? []).map((r) => ({ email: String(r.email), when: String(r.created_at) }));
}

export async function countSubscribers(view: "confirmed" | "pending"): Promise<number> {
  const db = serviceDb();
  if (view === "confirmed") {
    const { count, error } = await db
      .from("subscribers")
      .select("id", { count: "exact", head: true })
      .not("confirmed_at", "is", null);
    if (error) throw new Error("count failed");
    return count ?? 0;
  }
  const cutoff = new Date(Date.now() - PENDING_WINDOW_MS).toISOString();
  const { count, error } = await db
    .from("subscribers")
    .select("id", { count: "exact", head: true })
    .is("confirmed_at", null)
    .gte("created_at", cutoff);
  if (error) throw new Error("count failed");
  return count ?? 0;
}

/** All confirmed subscribers, read in pages so the export is not cut off at the default row limit. */
export async function allConfirmedSubscribers(): Promise<SubscriberRow[]> {
  const db = serviceDb();
  const rows: SubscriberRow[] = [];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await db
      .from("subscribers")
      .select("email,confirmed_at")
      .not("confirmed_at", "is", null)
      .order("confirmed_at", { ascending: false })
      .range(from, from + pageSize - 1);
    if (error) throw new Error("export read failed");
    const page = data ?? [];
    for (const r of page) rows.push({ email: String(r.email), when: String(r.confirmed_at) });
    if (page.length < pageSize) break;
  }
  return rows;
}

/** CSV with formula-injection protection: values starting with = + - @ are prefixed. */
export function toCsv(rows: SubscriberRow[]): string {
  const escape = (value: string) => {
    const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const lines = ["email,confirmed_on", ...rows.map((r) => `${escape(r.email)},${escape(r.when)}`)];
  return lines.join("\n") + "\n";
}
