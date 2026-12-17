import { NextResponse, type NextRequest } from "next/server";
import { serverSupabase } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await serverSupabase();
    await supabase.auth.signOut({ scope: "local" });
  } catch {
    // Even if sign-out fails, send the visitor back to the sign-in page.
  }
  return NextResponse.redirect(new URL("/team/sign-in", request.url), 303);
}
