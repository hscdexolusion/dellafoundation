import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const paths = [
    "/",
    "/about",
    "/what-we-do",
    "/get-involved",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
    "/cookie-notice",
    "/registration-details",
  ];
  return paths.map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
