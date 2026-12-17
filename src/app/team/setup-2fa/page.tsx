import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "@/components/team/AuthShell";
import SetupForm from "@/components/team/SetupForm";
import { serverSupabase } from "@/lib/supabase-server";
import { getAuthStage, type AuthStage } from "@/lib/team-auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Set up two-factor sign-in" };

export default async function SetupPage() {
  let state: AuthStage = { stage: "signed-out" };
  try {
    state = await getAuthStage();
  } catch {
    redirect("/team/sign-in?reason=unavailable");
  }

  if (state.stage === "signed-out") redirect("/team/sign-in");
  if (state.stage === "needs-code") redirect("/team/sign-in");
  if (state.stage === "ready") redirect("/team/submissions");
  if (state.stage === "not-team") redirect("/team/sign-in?reason=not-team");

  const supabase = await serverSupabase();
  const { data: factors } = await supabase.auth.mfa.listFactors();
  for (const factor of factors?.all ?? []) {
    if (factor.status === "unverified") await supabase.auth.mfa.unenroll({ factorId: factor.id });
  }

  const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: "Team authenticator" });
  if (error || !data) redirect("/team/sign-in?reason=unavailable");

  return (
    <AuthShell title="Set up two-factor" text="Each team member sets this up once. After that, a code from your app is needed for every sign-in.">
      <div className="auth-box">
        <div className="small">One-time setup</div>
        <h2>Scan the code</h2>
        <p className="muted">Open an authenticator app on your phone and scan this code.</p>
        <img src={data.totp.qr_code} alt="QR code for your authenticator app" className="qr-img" width={250} height={250} />
        <p className="muted" style={{ fontSize: 15, marginTop: 14 }}>
          Cannot scan? Enter this key in the app: <span className="secret">{data.totp.secret}</span>
        </p>
        <SetupForm factorId={data.id} />
      </div>
    </AuthShell>
  );
}
