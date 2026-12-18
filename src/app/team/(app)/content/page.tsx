import type { Metadata } from "next";
import Link from "next/link";
import { listPostsForTeam, type PostKind, type PostStatus } from "@/lib/posts";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = { title: "Events and news" };

export default async function ContentPage({ searchParams }: { searchParams: Promise<{ type?: string; status?: string; deleted?: string; mediaCleanup?: string }> }) {
  const params = await searchParams;
  const type: PostKind | "all" = params.type === "event" || params.type === "news" ? params.type : "all";
  const status: PostStatus | "all" = params.status === "published" || params.status === "draft" ? params.status : "all";
  const rows = await listPostsForTeam(type, status);

  const typeLink = (t: PostKind | "all") => `/team/content?type=${t}${status !== "all" ? `&status=${status}` : ""}`;
  const statusLink = (s: PostStatus | "all") => `/team/content?status=${s}${type !== "all" ? `&type=${type}` : ""}`;
  const TYPE_LABELS: Record<PostKind | "all", string> = { all: "All", event: "Events", news: "News" };
  const STATUS_LABELS: Record<PostStatus | "all", string> = { all: "All", published: "Published", draft: "Drafts" };

  return (
    <>
      <h1 className="page-title" style={{ fontSize: 40 }}>Events and news</h1>
      <div className="toolbar">
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <nav className="seg" aria-label="Filter by type">
            {(["all", "event", "news"] as const).map((t) => (
              <Link key={t} href={typeLink(t)} className={t === type ? "on" : ""}>
                {TYPE_LABELS[t]}
              </Link>
            ))}
          </nav>
          <nav className="seg" aria-label="Filter by status">
            {(["all", "published", "draft"] as const).map((s) => (
              <Link key={s} href={statusLink(s)} className={s === status ? "on" : ""}>
                {STATUS_LABELS[s]}
              </Link>
            ))}
          </nav>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/team/content/new?type=event" className="btn btn-primary">
            New event
          </Link>
          <Link href="/team/content/new?type=news" className="btn btn-ghost">
            New news post
          </Link>
        </div>
      </div>

      {params.deleted === "1" ? (
        <div className="flash ok" role="status">
          Event permanently deleted.
          {params.mediaCleanup === "failed" ? " Its uploaded image could not be removed; contact support to clean up the unused file." : ""}
        </div>
      ) : null}

      {rows.length === 0 ? (
        <p className="empty">Nothing here yet. Create an event or a news post to get started.</p>
      ) : (
        <table className="t">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Date</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <strong>{row.title}</strong>
                </td>
                <td>
                  <span className="tag tag-type">{row.kind === "event" ? "Event" : "News"}</span>
                </td>
                <td className="muted">
                  {row.kind === "event" && row.event_starts_at
                    ? formatWhen(row.event_starts_at)
                    : row.published_at
                      ? `Published ${formatWhen(row.published_at)}`
                      : `Edited ${formatWhen(row.updated_at)}`}
                </td>
                <td>
                  {row.status === "published" ? <span className="tag tag-live">Published</span> : <span className="tag tag-done">Draft</span>}
                </td>
                <td style={{ textAlign: "right" }}>
                  <Link className="table-link" href={`/team/content/${row.id}`}>
                    Edit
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
