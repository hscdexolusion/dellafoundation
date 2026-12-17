import type { Metadata } from "next";
import PostListItem from "@/components/posts/PostListItem";
import { listPublished, type Post } from "@/lib/posts";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "News",
  description: "The latest news from Della Foundation.",
};

export default async function NewsPage() {
  let posts: Post[] = [];
  let unavailable = false;
  try {
    posts = await listPublished("news", "all");
  } catch {
    unavailable = true;
  }

  return (
    <section className="wrap" style={{ padding: "72px 0 96px" }}>
      <h1 className="page-title">News</h1>
      {unavailable ? (
        <p className="lead">News is not available right now. Please check back soon.</p>
      ) : posts.length === 0 ? (
        <p className="muted">No news yet. Check back soon.</p>
      ) : (
        <div className="post-list">
          {posts.map((post) => (
            <PostListItem key={post.id} post={post} base="/news" />
          ))}
        </div>
      )}
    </section>
  );
}
