import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostForm from "@/components/team/PostForm";
import { getPostById, imageUrl } from "@/lib/posts";
import { isUuid } from "@/lib/team-data";

export const metadata: Metadata = { title: "Edit item" };

export default async function EditContentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  if (!isUuid(id)) notFound();

  const post = await getPostById(id);
  if (!post) notFound();

  const publicPath = post.kind === "event" ? `/events/${post.slug}` : `/news/${post.slug}`;

  return (
    <>
      <Link href="/team/content" className="back">
        Back to events and news
      </Link>
      <div className="head-row">
        <h2 style={{ fontSize: 40 }}>{post.title}</h2>
        <span className="tag tag-type">{post.kind === "event" ? "Event" : "News"}</span>
        {post.status === "published" ? <span className="tag tag-live">Published</span> : <span className="tag tag-done">Draft</span>}
      </div>
      <div style={{ marginTop: 28 }}>
        <PostForm
          kind={post.kind}
          post={post}
          postImageUrl={post.image_path ? imageUrl(post.image_path) : null}
          publicPath={publicPath}
          saved={saved === "1"}
        />
      </div>
    </>
  );
}
