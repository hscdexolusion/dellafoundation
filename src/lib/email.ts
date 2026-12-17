import "server-only";

// Sends email through Resend's HTTP API. Without configuration, nothing is sent.
// Email bodies never include the submitter's details for the team notification.

export async function sendEmail(to: string, subject: string, text: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;

  if (!apiKey || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[email not sent: not configured] ${subject}`);
    }
    return false;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
    signal: AbortSignal.timeout(8000),
  });
  return response.ok;
}

export async function notifyTeam(subject: string): Promise<void> {
  const team = process.env.TEAM_NOTIFY_EMAIL;
  if (!team) return;
  await sendEmail(
    team,
    subject,
    "A new submission was received on the website. Open the Supabase dashboard to read it."
  );
}
