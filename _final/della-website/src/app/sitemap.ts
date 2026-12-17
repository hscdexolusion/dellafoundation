import type { MetadataRoute } from "next";
import { listPublished } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const paths = [
    "/",
    "/about",
    "/what-we-do",
    "/events",
    "/news",
    "/get-involved",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
    "/cookie-notice",
    "/registration-details",
  ];
  const entries: MetadataRoute.Sitemap = paths.map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));

  try {
    const [events, news] = await Promise.all([listPublished("event", "all"), listPublished("news", "all")]);
    for (const post of events) entries.push({ url: `${base}/events/${post.slug}`, lastModified: new Date(post.updated_at) });
    for (const post of news) entries.push({ url: `${base}/news/${post.slug}`, lastModified: new Date(post.updated_at) });
  } catch {
    // If the database is unavailable, the static pages are still listed.
  }

  return entries;
}
