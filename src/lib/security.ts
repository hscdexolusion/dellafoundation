import "server-only";
import { createHmac, randomBytes } from "node:crypto";
import { headers } from "next/headers";

function secret(): string {
  const value = process.env.IP_HASH_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error("IP_HASH_SECRET must be set in production");
  }
  return "development-only-secret";
}

/** Keyed hash, so stored values cannot be reversed without the secret. */
export function keyedHash(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

/** Creates a random one-time token for email confirmation. */
export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

/** A hashed identifier for the requesting client, used only for rate limiting. */
export async function clientKey(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || h.get("x-real-ip") || "unknown";
  return keyedHash(ip);
}

/** Returns true when the form looks automated: a filled honeypot or an impossibly fast submit. */
export function looksAutomated(formData: FormData): boolean {
  if (String(formData.get("website") ?? "").trim() !== "") return true;
  const started = Number(formData.get("startedAt") ?? 0);
  if (started > 0 && Date.now() - started < 2500) return true;
  return false;
}
