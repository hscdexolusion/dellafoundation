import "server-only";
import { redirect } from "next/navigation";
import { serverSupabase } from "@/lib/supabase-server";
import { serviceDb } from "@/lib/db";

export type TeamMember = { userId: string; name: string; email: string };

export type AuthStage =
  | { stage: "signed-out" }
  | { stage: "needs-setup"; email: string }
  | { stage: "needs-code"; email: string }
  | { stage: "not-team"; email: string }
  | { stage: "ready"; member: TeamMember };

/** Looks up an active team member by Supabase Auth user id. */
export async function teamMemberRecord(userId: string): Promise<{ name: string } | null> {
  const { data, error } = await serviceDb()
    .from("team_members")
    .select("name")
    .eq("user_id", userId)
    .eq("active", true)
    .maybeSingle();
  if (error) throw new Error("team lookup failed");
  return data ? { name: String(data.name) } : null;
}

/** Works out where the visitor is in the sign-in flow. */
export async function getAuthStage(): Promise<AuthStage> {
  const supabase = await serverSupabase();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) return { stage: "signed-out" };

  const email = user.email ?? "";
  const record = await teamMemberRecord(user.id);
  if (!record) return { stage: "not-team", email };

  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel === "aal2") {
    return { stage: "ready", member: { userId: user.id, name: record.name, email } };
  }

  const { data: factors } = await supabase.auth.mfa.listFactors();
  const verified = (factors?.totp ?? []).some((f) => f.status === "verified");
  return verified ? { stage: "needs-code", email } : { stage: "needs-setup", email };
}

/** For pages and layouts: returns the signed-in team member or redirects. */
export async function requireTeamMember(): Promise<TeamMember> {
  let state: AuthStage = { stage: "signed-out" };
  try {
    state = await getAuthStage();
  } catch {
    redirect("/team/sign-in?reason=unavailable");
  }
  if (state.stage === "ready") return state.member;
  if (state.stage === "not-team") redirect("/team/sign-in?reason=not-team");
  redirect("/team/sign-in");
}

/** For route handlers: returns the team member, or null when not signed in. */
export async function requireTeamMemberApi(): Promise<TeamMember | null> {
  try {
    const state = await getAuthStage();
    return state.stage === "ready" ? state.member : null;
  } catch {
    return null;
  }
}
