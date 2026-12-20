import Link from "next/link";
import { notFound } from "next/navigation";
import PostBody from "@/components/posts/PostBody";
import { formatWhen } from "@/lib/format";
import { getPublishedBySlug, imageUrl, isValidSlug } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isValidSlug(slug)) notFound();

  const post = await getPublishedBySlug("event", slug);
  if (!post) notFound();

  const starts = post.event_starts_at ? formatWhen(post.event_starts_at) : "";
  const ends = post.event_ends_at ? formatWhen(post.event_ends_at) : "";

  return (
    <article className="wrap" style={{ padding: "64px 0 96px" }}>
      <Link href="/events" className="inline-link">
        All events
      </Link>
      <h1 className="page-title" style={{ marginTop: 28 }}>{post.title}</h1>
      <p className="post-meta">
        {starts}
        {ends ? ` to ${ends}` : ""}
        {post.location ? ` · ${post.location}` : ""}
      </p>
      <p className="lead" style={{ marginBottom: 8 }}>{post.summary}</p>
      {post.image_path ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="post-image" src={imageUrl(post.image_path)} alt={post.image_alt ?? ""} />
      ) : null}
      <PostBody body={post.body} />
      <section className="support-cta">
        <div>
          <h2>Support this event</h2>
          <p className="muted">Help make this community health outreach possible with a contribution.</p>
        </div>
        <Link href="/support" className="btn btn-primary">
          See ways to support
        </Link>
      </section>
    </article>
  );
}
