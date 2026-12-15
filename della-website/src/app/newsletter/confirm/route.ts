import { NextResponse, type NextRequest } from "next/server";
import { confirmSubscriber } from "@/lib/db";
import { keyedHash } from "@/lib/security";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token") ?? "";
  const valid = token.length >= 32 && token.length <= 200 && /^[A-Za-z0-9_-]+$/.test(token);

  let confirmed = false;
  if (valid) {
    try {
      confirmed = await confirmSubscriber(keyedHash(token));
    } catch {
      confirmed = false;
    }
  }

  const status = confirmed ? "ok" : "failed";
  return NextResponse.redirect(new URL(`/thank-you?from=newsletter&status=${status}`, request.url), 303);
}
