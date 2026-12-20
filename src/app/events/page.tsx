import type { Metadata } from "next";
import Link from "next/link";
import PostListItem from "@/components/posts/PostListItem";
import { listPublished, type Post } from "@/lib/posts";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Events and outreaches",
  description: "Upcoming and past events and outreaches from Della Foundation.",
};

export default async function EventsPage() {
  let upcoming: Post[] = [];
  let past: Post[] = [];
  let unavailable = false;
  try {
    [upcoming, past] = await Promise.all([listPublished("event", "upcoming"), listPublished("event", "past")]);
  } catch {
    unavailable = true;
  }

  return (
    <section className="wrap" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">Events and outreaches</h1>
      {unavailable ? (
        <p className="lead">Events are not available right now. Please check back soon.</p>
      ) : (
        <>
          <h2 style={{ marginTop: 40 }}>Coming up</h2>
          {upcoming.length === 0 ? (
            <p className="muted">No upcoming events yet. Check back soon.</p>
          ) : (
            <div className="post-list">
              {upcoming.map((post) => (
                <PostListItem key={post.id} post={post} base="/events" />
              ))}
            </div>
          )}

          {past.length > 0 ? (
            <>
              <h2 style={{ marginTop: 72 }}>Past events</h2>
              <div className="post-list">
                {past.map((post) => (
                  <PostListItem key={post.id} post={post} base="/events" />
                ))}
              </div>
            </>
          ) : null}
        </>
      )}
      <div className="support-cta">
        <div>
          <h2>Support an upcoming event</h2>
          <p className="muted">Help make community health outreach possible with a contribution.</p>
        </div>
        <Link href="/support" className="btn btn-primary">
          See ways to support
        </Link>
      </div>
    </section>
  );
}
