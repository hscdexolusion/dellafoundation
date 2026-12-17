import type { Metadata } from "next";
import Link from "next/link";
import { countSubscribers, listSubscribers } from "@/lib/team-data";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = { title: "Subscribers" };

export default async function SubscribersPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const params = await searchParams;
  const view = params.view === "pending" ? "pending" : "confirmed";
  const [rows, confirmedCount, pendingCount] = await Promise.all([
    listSubscribers(view),
    countSubscribers("confirmed"),
    countSubscribers("pending"),
  ]);

  return (
    <>
      <h1 className="page-title" style={{ fontSize: 40 }}>Subscribers</h1>
      <div className="toolbar">
        <nav className="seg" aria-label="Filter subscribers">
          <Link href="/team/subscribers?view=confirmed" className={view === "confirmed" ? "on" : ""}>
            Confirmed ({confirmedCount})
          </Link>
          <Link href="/team/subscribers?view=pending" className={view === "pending" ? "on" : ""}>
            Pending ({pendingCount})
          </Link>
        </nav>
        {view === "confirmed" ? (
          <a className="btn btn-teal" href="/team/subscribers/export">
            Export CSV
          </a>
        ) : null}
      </div>

      {rows.length === 0 ? (
        <p className="empty">
          {view === "confirmed" ? "No confirmed subscribers yet." : "No subscriptions are waiting for confirmation."}
        </p>
      ) : (
        <table className="t">
          <thead>
            <tr>
              <th>Email</th>
              <th>{view === "confirmed" ? "Confirmed on" : "Requested on"}</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.email + row.when}>
                <td>
                  <strong>{row.email}</strong>
                </td>
                <td className="muted">{formatWhen(row.when)}</td>
                <td>
                  {view === "confirmed" ? (
                    <span className="tag tag-done">Confirmed</span>
                  ) : (
                    <span className="tag tag-wait">Waiting for confirmation</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="muted" style={{ fontSize: 16, marginTop: 28 }}>
        Each export is recorded with your name and the time. Pending addresses expire 48 hours after they subscribe.
      </p>
    </>
  );
}
