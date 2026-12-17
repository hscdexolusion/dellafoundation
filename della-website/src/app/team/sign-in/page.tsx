import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "@/components/team/AuthShell";
import SignInForms, { type SignInStage } from "@/components/team/SignInForms";
import { getAuthStage, type AuthStage } from "@/lib/team-auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign in" };

const NOTICES: Record<string, string> = {
  idle: "You were signed out after a period without activity.",
  "not-team": "This account is not on the team.",
  unavailable: "The team area is not available right now. Please try again later.",
};

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ reason?: string }> }) {
  const { reason } = await searchParams;

  let state: AuthStage = { stage: "signed-out" };
  try {
    state = await getAuthStage();
  } catch {
    state = { stage: "signed-out" };
  }

  if (state.stage === "ready") redirect("/team/submissions");
  if (state.stage === "needs-setup") redirect("/team/setup-2fa");

  const stage: SignInStage =
    state.stage === "not-team" ? "not-team" : state.stage === "needs-code" ? "needs-code" : "signed-out";
  const email = "email" in state ? state.email : "";
  const notice = reason ? NOTICES[reason] : undefined;

  return (
    <AuthShell title="Team area" text="For named team members only. Visitors do not need an account, and nothing here is public.">
      <SignInForms stage={stage} email={email} notice={notice} />
    </AuthShell>
  );
}
