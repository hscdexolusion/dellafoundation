import Link from "next/link";
import { notFound } from "next/navigation";
import PostBody from "@/components/posts/PostBody";
import { formatWhen } from "@/lib/format";
import { getPublishedBySlug, imageUrl, isValidSlug } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isValidSlug(slug)) notFound();

  const post = await getPublishedBySlug("news", slug);
  if (!post) notFound();

  return (
    <article className="wrap" style={{ padding: "64px 0 96px" }}>
      <Link href="/news" className="inline-link">
        All news
      </Link>
      <h1 className="page-title" style={{ marginTop: 28 }}>{post.title}</h1>
      <p className="post-meta">{post.published_at ? formatWhen(post.published_at) : ""}</p>
      <p className="lead" style={{ marginBottom: 8 }}>{post.summary}</p>
      {post.image_path ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="post-image" src={imageUrl(post.image_path)} alt={post.image_alt ?? ""} />
      ) : null}
      <PostBody body={post.body} />
    </article>
  );
}
