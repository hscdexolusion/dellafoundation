import Link from "next/link";
import { formatWhen } from "@/lib/format";
import type { Post } from "@/lib/posts";

export default function PostListItem({ post, base }: { post: Post; base: "/events" | "/news" }) {
  const when =
    post.kind === "event" && post.event_starts_at
      ? formatWhen(post.event_starts_at)
      : post.published_at
        ? formatWhen(post.published_at)
        : "";
  return (
    <Link href={`${base}/${post.slug}`} className="post-item">
      <span className="when">
        {when}
        {post.kind === "event" && post.location ? (
          <>
            <br />
            {post.location}
          </>
        ) : null}
      </span>
      <span>
        <span className="post-title">{post.title}</span>
        <span className="post-summary">{post.summary}</span>
      </span>
    </Link>
  );
}
