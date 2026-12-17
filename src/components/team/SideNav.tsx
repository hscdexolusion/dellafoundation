"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideNav({ newCount }: { newCount: number }) {
  const path = usePathname();
  const onSubmissions = path.startsWith("/team/submissions");
  const onContent = path.startsWith("/team/content");
  const onSubscribers = path.startsWith("/team/subscribers");
  return (
    <>
      <Link href="/team/submissions" className={`item ${onSubmissions ? "on" : ""}`}>
        <span>Submissions</span>
        <span className="count">{newCount}</span>
      </Link>
      <Link href="/team/content" className={`item ${onContent ? "on" : ""}`}>
        <span>Events &amp; news</span>
      </Link>
      <Link href="/team/subscribers" className={`item ${onSubscribers ? "on" : ""}`}>
        <span>Subscribers</span>
      </Link>
    </>
  );
}
