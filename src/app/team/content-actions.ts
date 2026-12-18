"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { ZodError } from "zod";
import { requireTeamMember } from "@/lib/team-auth";
import { audit, isUuid } from "@/lib/team-data";
import {
  createPost,
  deleteEventPost,
  getPostById,
  isPostKind,
  parseAccraDateTime,
  postSchema,
  removeStoredImage,
  slugify,
  updatePost,
  uploadPostImage,
  type PostKind,
  type PostWrite,
} from "@/lib/posts";
import type { FormState } from "@/lib/form-state";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function fieldErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export async function savePost(_prev: FormState, formData: FormData): Promise<FormState> {
  const member = await requireTeamMember();

  const kindRaw = text(formData, "kind");
  if (!isPostKind(kindRaw)) return { ok: false, message: "Choose whether this is an event or a news post." };
  const kind: PostKind = kindRaw;

  const idRaw = text(formData, "id");
  if (idRaw && !isUuid(idRaw)) return { ok: false, message: "This page has expired. Reload it and try again." };
  const existing = idRaw ? await getPostById(idRaw) : null;
  if (idRaw && !existing) return { ok: false, message: "This item no longer exists." };

  const values = {
    title: text(formData, "title"),
    summary: text(formData, "summary"),
    body: text(formData, "body"),
    location: text(formData, "location"),
    startsAt: text(formData, "startsAt"),
    endsAt: text(formData, "endsAt"),
    imageAlt: text(formData, "imageAlt"),
    intent: text(formData, "intent") === "publish" ? "publish" : "draft",
  };
  const publish = values.intent === "publish";

  const parsed = postSchema.safeParse({ kind, ...values });
  const errors: Record<string, string> = parsed.success ? {} : fieldErrors(parsed.error);

  let startIso: string | null = null;
  let endIso: string | null = null;
  if (kind === "event") {
    startIso = parseAccraDateTime(values.startsAt);
    if (!startIso) errors.startsAt = "Choose the date and time the event starts.";
    if (values.endsAt) {
      endIso = parseAccraDateTime(values.endsAt);
      if (!endIso) errors.endsAt = "Check the end date and time.";
      else if (startIso && endIso <= startIso) errors.endsAt = "The end must be after the start.";
    }
    if (publish && !values.location) errors.location = "Add the location before publishing an event.";
  }

  const file = formData.get("image");
  const hasNewFile = file instanceof File && file.size > 0;
  const keepImage = existing?.image_path ?? null;
  const removeRequested = text(formData, "removeImage") === "1";
  const hasImageAfter = hasNewFile || (keepImage !== null && !removeRequested);
  if (hasImageAfter && !values.imageAlt) errors.imageAlt = "Describe the image for people who cannot see it.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please check the highlighted fields.", errors, values };
  }

  let imagePath: string | null = keepImage;
  let savedId: string = idRaw;
  try {
    if (hasNewFile) {
      const uploaded = await uploadPostImage(file as File);
      if ("error" in uploaded) {
        return { ok: false, message: uploaded.error, errors: { image: uploaded.error }, values };
      }
      imagePath = uploaded.path;
      if (keepImage) await removeStoredImage(keepImage).catch(() => undefined);
    } else if (removeRequested && keepImage) {
      await removeStoredImage(keepImage).catch(() => undefined);
      imagePath = null;
    }

    const now = new Date().toISOString();
    const wasPublished = existing?.status === "published";
    const data: PostWrite = {
      kind,
      title: values.title,
      summary: values.summary,
      body: values.body,
      status: publish ? "published" : "draft",
      location: values.location || null,
      event_starts_at: kind === "event" ? startIso : null,
      event_ends_at: kind === "event" ? endIso : null,
      image_path: imagePath,
      image_alt: imagePath && values.imageAlt ? values.imageAlt : null,
      published_at: publish ? (wasPublished ? (existing?.published_at ?? now) : now) : (existing?.published_at ?? null),
    };

    if (idRaw) {
      await updatePost(idRaw, data);
    } else {
      savedId = await createPost({ ...data, slug: slugify(values.title) });
    }

    const action = !idRaw
      ? "create_post"
      : publish && !wasPublished
        ? "publish_post"
        : !publish && wasPublished
          ? "unpublish_post"
          : "edit_post";
    await audit(member.userId, action, `post:${savedId}`);
  } catch {
    console.error("[post save] failed");
    return { ok: false, message: "We could not save this. Please try again in a moment.", values };
  }

  revalidatePath("/", "layout");
  redirect(`/team/content/${savedId}?saved=1`);
}

export async function deleteEvent(formData: FormData): Promise<void> {
  const member = await requireTeamMember();
  const id = text(formData, "id");
  if (!isUuid(id)) throw new Error("invalid event");

  const post = await getPostById(id);
  if (!post || post.kind !== "event") throw new Error("event not found");

  await deleteEventPost(id);
  await audit(member.userId, "delete_post", `event:${id}`);

  let mediaCleanupFailed = false;
  if (post.image_path) {
    try {
      await removeStoredImage(post.image_path);
    } catch (error) {
      console.error("[event delete] image cleanup failed", error);
      mediaCleanupFailed = true;
    }
  }

  revalidatePath("/", "layout");
  redirect(`/team/content?deleted=1${mediaCleanupFailed ? "&mediaCleanup=failed" : ""}`);
}
