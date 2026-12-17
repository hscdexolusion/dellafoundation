import { NextResponse } from "next/server";
import { requireTeamMemberApi } from "@/lib/team-auth";
import { allConfirmedSubscribers, audit, toCsv } from "@/lib/team-data";

export async function GET() {
  const member = await requireTeamMemberApi();
  if (!member) return new NextResponse("Please sign in to the team area first.", { status: 401 });

  const rows = await allConfirmedSubscribers();
  await audit(member.userId, "export_subscribers", `count:${rows.length}`);

  return new NextResponse(toCsv(rows), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="confirmed-subscribers.csv"',
      "Cache-Control": "no-store",
    },
  });
}
