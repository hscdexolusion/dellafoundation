import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

// Uses the service role key on the server only. Row Level Security blocks the public keys.
function db(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

export async function insertContactMessage(row: {
  name: string;
  email: string;
  message: string;
  privacy_consent: true;
}) {
  const { error } = await db().from("contact_messages").insert(row);
  if (error) throw new Error(`contact insert failed: ${error.code ?? "unknown"}`);
}

export async function insertInterest(row: {
  name: string;
  email: string;
  interest: string;
  message?: string;
  privacy_consent: true;
}) {
  const { error } = await db().from("interest_submissions").insert(row);
  if (error) throw new Error(`interest insert failed: ${error.code ?? "unknown"}`);
}

/** Returns "already-confirmed" when the address is subscribed, otherwise stores a fresh pending token. */
export async function savePendingSubscriber(email: string, tokenHash: string) {
  const { data: existing, error: readError } = await db()
    .from("subscribers")
    .select("confirmed_at")
    .eq("email", email)
    .maybeSingle();
  if (readError) throw new Error(`subscriber read failed: ${readError.code ?? "unknown"}`);
  if (existing?.confirmed_at) return "already-confirmed" as const;

  const { error } = await db()
    .from("subscribers")
    .upsert(
      {
        email,
        confirm_token_hash: tokenHash,
        confirmed_at: null,
        created_at: new Date().toISOString(),
      },
      { onConflict: "email" }
    );
  if (error) throw new Error(`subscriber save failed: ${error.code ?? "unknown"}`);
  return "pending" as const;
}

/** Confirms a subscription if the token matches and was issued within the last 48 hours. */
export async function confirmSubscriber(tokenHash: string): Promise<boolean> {
  const cutoff = new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString();
  const { data, error } = await db()
    .from("subscribers")
    .update({ confirmed_at: new Date().toISOString(), confirm_token_hash: null })
    .eq("confirm_token_hash", tokenHash)
    .is("confirmed_at", null)
    .gte("created_at", cutoff)
    .select("id");
  if (error) throw new Error(`subscriber confirm failed: ${error.code ?? "unknown"}`);
  return (data?.length ?? 0) > 0;
}

export const serviceDb = db;
