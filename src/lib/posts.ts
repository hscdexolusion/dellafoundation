import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import { z } from "zod";
import { serviceDb } from "@/lib/db";

export type PostKind = "event" | "news";
export type PostStatus = "draft" | "published";

export type Post = {
  id: string;
  kind: PostKind;
  slug: string;
  title: string;
  summary: string;
  body: string;
  status: PostStatus;
  event_starts_at: string | null;
  event_ends_at: string | null;
  location: string | null;
  image_path: string | null;
  image_alt: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PostListRow = Pick<Post, "id" | "kind" | "title" | "status" | "event_starts_at" | "published_at" | "updated_at">;

export type PostWrite = {
  kind: PostKind;
  title: string;
  summary: string;
  body: string;
  status: PostStatus;
  event_starts_at: string | null;
  event_ends_at: string | null;
  location: string | null;
  image_path: string | null;
  image_alt: string | null;
  published_at: string | null;
};

const BUCKET = "site-media";
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const DATETIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function isPostKind(value: string): value is PostKind {
  return value === "event" || value === "news";
}

export function isValidSlug(value: string): boolean {
  return value.length >= 3 && value.length <= 120 && SLUG.test(value);
}

/** Makes a readable URL slug. A short random suffix keeps slugs unique. */
export function slugify(title: string): string {
  const base = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return `${base || "post"}-${randomBytes(3).toString("hex")}`;
}

/** Reads a datetime-local value entered by the team. Ghana does not observe daylight saving time, so Accra time equals UTC. */
export function parseAccraDateTime(value: string): string | null {
  if (!DATETIME.test(value)) return null;
  const date = new Date(`${value}:00Z`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function imageUrl(path: string): string {
  return `${process.env.SUPABASE_URL ?? ""}/storage/v1/object/public/${BUCKET}/${path}`;
}

/** Checks the file's first bytes, so a renamed file of another type is rejected. SVG is never accepted. */
function detectImage(buf: Buffer): { ext: "jpg" | "png" | "webp"; mime: string } | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length >= 8 && buf.subarray(0, 8).equals(png)) return { ext: "png", mime: "image/png" };
  if (buf.length >= 12 && buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") {
    return { ext: "webp", mime: "image/webp" };
  }
  return null;
}

export async function uploadPostImage(file: File): Promise<{ path: string } | { error: string }> {
  if (file.size > MAX_IMAGE_BYTES) return { error: "Images must be 3 MB or smaller." };
  const buf = Buffer.from(await file.arrayBuffer());
  const type = detectImage(buf);
  if (!type) return { error: "Upload a JPEG, PNG, or WebP image." };

  const path = `posts/${randomUUID()}.${type.ext}`;
  const { error } = await serviceDb()
    .storage.from(BUCKET)
    .upload(path, buf, { contentType: type.mime, cacheControl: "31536000", upsert: false });
  if (error) throw new Error("image upload failed");
  return { path };
}

export async function removeStoredImage(path: string): Promise<void> {
  const { error } = await serviceDb().storage.from(BUCKET).remove([path]);
  if (error) throw new Error("image removal failed");
}

/** Validates the text fields. Event dates are checked separately in the action. */
export const postSchema = z.object({
  kind: z.enum(["event", "news"]),
  title: z
    .string()
    .trim()
    .min(3, { error: "Add a title of at least 3 characters." })
    .max(150, { error: "Keep the title under 150 characters." }),
  summary: z
    .string()
    .trim()
    .min(10, { error: "Write a short summary of at least 10 characters." })
    .max(300, { error: "Keep the summary under 300 characters." }),
  body: z
    .string()
    .trim()
    .min(10, { error: "Write at least 10 characters in the body." })
    .max(20000, { error: "The body is too long." }),
  location: z.string().trim().max(150, { error: "Keep the location under 150 characters." }),
  imageAlt: z.string().trim().max(200, { error: "Keep the image description under 200 characters." }),
  intent: z.enum(["draft", "publish"]),
});

// Team area queries

export async function listPostsForTeam(kind: PostKind | "all", status: PostStatus | "all"): Promise<PostListRow[]> {
  let query = serviceDb()
    .from("posts")
    .select("id,kind,title,status,event_starts_at,published_at,updated_at")
    .order("updated_at", { ascending: false })
    .limit(200);
  if (kind !== "all") query = query.eq("kind", kind);
  if (status !== "all") query = query.eq("status", status);
  const { data, error } = await query;
  if (error) throw new Error("list posts failed");
  return (data ?? []) as PostListRow[];
}

export async function getPostById(id: string): Promise<Post | null> {
  const { data, error } = await serviceDb().from("posts").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error("read post failed");
  return (data as Post | null) ?? null;
}

export async function createPost(data: PostWrite & { slug: string }): Promise<string> {
  const { data: row, error } = await serviceDb().from("posts").insert(data).select("id").single();
  if (error || !row) throw new Error("create post failed");
  return String(row.id);
}

export async function updatePost(id: string, data: Partial<PostWrite>): Promise<void> {
  const { error } = await serviceDb()
    .from("posts")
    .update({ ...data, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error("update post failed");
}

export async function deleteEventPost(id: string): Promise<void> {
  const { error, count } = await serviceDb()
    .from("posts")
    .delete({ count: "exact" })
    .eq("id", id)
    .eq("kind", "event");
  if (error || count !== 1) throw new Error("delete event failed");
}

// Public queries (published items only)

export async function listPublished(kind: PostKind, when: "upcoming" | "past" | "all"): Promise<Post[]> {
  const now = new Date().toISOString();
  let query = serviceDb().from("posts").select("*").eq("kind", kind).eq("status", "published");
  if (kind === "event") {
    if (when === "upcoming") query = query.gte("event_starts_at", now).order("event_starts_at", { ascending: true });
    else if (when === "past") query = query.lt("event_starts_at", now).order("event_starts_at", { ascending: false });
    else query = query.order("event_starts_at", { ascending: true });
  } else {
    query = query.order("published_at", { ascending: false });
  }
  const { data, error } = await query.limit(200);
  if (error) throw new Error("list published failed");
  return (data ?? []) as Post[];
}

export async function getPublishedBySlug(kind: PostKind, slug: string): Promise<Post | null> {
  const { data, error } = await serviceDb()
    .from("posts")
    .select("*")
    .eq("kind", kind)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw new Error("read published failed");
  return (data as Post | null) ?? null;
}
