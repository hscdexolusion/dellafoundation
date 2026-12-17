import type { Metadata } from "next";
import Link from "next/link";
import PostForm from "@/components/team/PostForm";

export const metadata: Metadata = { title: "New item" };

export default async function NewContentPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const kind = type === "news" ? "news" : "event";

  return (
    <>
      <Link href="/team/content" className="back">
        Back to events and news
      </Link>
      <h1 className="page-title" style={{ fontSize: 40 }}>{kind === "event" ? "New event or outreach" : "New news post"}</h1>
      <PostForm kind={kind} post={null} postImageUrl={null} publicPath={null} saved={false} />
    </>
  );
}
