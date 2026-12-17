import type { Metadata } from "next";
import Link from "next/link";
import { listSubmissions, type StatusFilter } from "@/lib/team-data";
import { formatWhen, typeLabel } from "@/lib/format";

export const metadata: Metadata = { title: "Submissions" };

const STATUSES: StatusFilter[] = ["all", "new", "handled"];
const LABELS: Record<StatusFilter, string> = { all: "All", new: "New", handled: "Handled" };

export default async function SubmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const params = await searchParams;
  const status: StatusFilter = STATUSES.includes(params.status as StatusFilter) ? (params.status as StatusFilter) : "all";
  const q = (params.q ?? "").slice(0, 80);
  const rows = await listSubmissions(status, q);

  const statusLink = (s: StatusFilter) => `/team/submissions?status=${s}${q ? `&q=${encodeURIComponent(q)}` : ""}`;

  return (
    <>
      <h1 className="page-title" style={{ fontSize: 40 }}>Submissions</h1>
      <div className="toolbar">
        <nav className="seg" aria-label="Filter by status">
          {STATUSES.map((s) => (
            <Link key={s} href={statusLink(s)} className={s === status ? "on" : ""} aria-current={s === status ? "page" : undefined}>
              {LABELS[s]}
            </Link>
          ))}
        </nav>
        <form action="/team/submissions" method="get">
          <input type="hidden" name="status" value={status} />
          <input className="search" name="q" defaultValue={q} placeholder="Search by sender name or email" aria-label="Search submissions" />
        </form>
      </div>

      {rows.length === 0 ? (
        <p className="empty">No submissions match these filters.</p>
      ) : (
        <table className="t">
          <thead>
            <tr>
              <th>Received</th>
              <th>Sender</th>
              <th>Type</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.kind}-${row.id}`}>
                <td className="muted">{formatWhen(row.created_at)}</td>
                <td>
                  <strong>{row.name}</strong>
                  <div className="muted" style={{ fontSize: 15 }}>{row.email}</div>
                </td>
                <td>
                  <span className="tag tag-type">{typeLabel(row.kind, row.interest)}</span>
                </td>
                <td>
                  {row.handled ? <span className="tag tag-done">Handled</span> : <span className="tag tag-new">New</span>}
                </td>
                <td style={{ textAlign: "right" }}>
                  <Link className="table-link" href={`/team/submissions/${row.kind}/${row.id}`}>
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
