"use client";

import { useActionState } from "react";
import { deleteEvent, savePost } from "@/app/team/content-actions";
import { initialFormState, type FormState } from "@/lib/form-state";
import { Field, Notice } from "@/components/FormFields";
import { toDateTimeLocal } from "@/lib/format";
import type { Post, PostKind } from "@/lib/posts";

export default function PostForm({
  kind,
  post,
  postImageUrl,
  publicPath,
  saved,
}: {
  kind: PostKind;
  post: Post | null;
  postImageUrl: string | null;
  publicPath: string | null;
  saved: boolean;
}) {
  const [state, action, pending] = useActionState(savePost, initialFormState);
  const errors = state.errors ?? {};
  const isEvent = kind === "event";
  const isPublished = post?.status === "published";

  const v = (key: string, fallback: string) => (state.values ? (state.values[key] ?? "") : fallback);
  const defaults = {
    title: post?.title ?? "",
    summary: post?.summary ?? "",
    body: post?.body ?? "",
    location: post?.location ?? "",
    startsAt: toDateTimeLocal(post?.event_starts_at),
    endsAt: toDateTimeLocal(post?.event_ends_at),
    imageAlt: post?.image_alt ?? "",
  };

  return (
    <>
    <form action={action} className="form-panel" style={{ maxWidth: 820 }}>
      <input type="hidden" name="kind" value={kind} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}

      {saved && !state.message ? <div className="flash ok">Saved.</div> : null}
      <Notice state={state} />

      {publicPath && isPublished ? (
        <p className="muted" style={{ marginTop: 0 }}>
          Live now at <a className="table-link" href={publicPath}>{publicPath}</a>
        </p>
      ) : null}

      <Field label="Title" name="title" defaultValue={v("title", defaults.title)} error={errors.title} />

      <AreaField
        label="Short summary (shown in lists)"
        name="summary"
        value={v("summary", defaults.summary)}
        error={errors.summary}
        height={110}
      />

      {isEvent ? (
        <>
          <Field label="Starts (Ghana time)" name="startsAt" type="datetime-local" defaultValue={v("startsAt", defaults.startsAt)} error={errors.startsAt} />
          <Field label="Ends (optional)" name="endsAt" type="datetime-local" defaultValue={v("endsAt", defaults.endsAt)} error={errors.endsAt} />
          <Field label="Location" name="location" defaultValue={v("location", defaults.location)} error={errors.location} />
        </>
      ) : null}

      <AreaField
        label="Body (leave a blank line between paragraphs)"
        name="body"
        value={v("body", defaults.body)}
        error={errors.body}
        height={340}
      />

      <div className="field-block">
        <label htmlFor="f-image">Image (optional)</label>
        {postImageUrl ? (
          <img src={postImageUrl} alt="Current image" style={{ width: 220, borderRadius: 16, display: "block", marginBottom: 12 }} />
        ) : null}
        <input id="f-image" name="image" type="file" accept="image/jpeg,image/png,image/webp" className="input-el" style={{ height: "auto", padding: 14 }} aria-describedby="f-image-hint" />
        <p id="f-image-hint" className="field-hint">JPEG, PNG, or WebP, up to 3 MB.</p>
        {errors.image ? <p className="field-error">{errors.image}</p> : null}
        {postImageUrl ? (
          <label className="consent" style={{ marginTop: 12 }}>
            <input type="checkbox" name="removeImage" value="1" />
            <span>Remove the current image</span>
          </label>
        ) : null}
      </div>

      <Field
        label="Image description (for people who cannot see the image)"
        name="imageAlt"
        defaultValue={v("imageAlt", defaults.imageAlt)}
        error={errors.imageAlt}
      />

      <div className="submit-row" style={{ marginTop: 28 }}>
        {isPublished ? (
          <>
            <button type="submit" name="intent" value="publish" className="btn btn-primary" disabled={pending}>
              {pending ? "Saving..." : "Save changes"}
            </button>
            <button type="submit" name="intent" value="draft" className="btn btn-ghost" disabled={pending}>
              Unpublish
            </button>
          </>
        ) : (
          <>
            <button type="submit" name="intent" value="draft" className="btn btn-ghost" disabled={pending}>
              Save draft
            </button>
            <button type="submit" name="intent" value="publish" className="btn btn-primary" disabled={pending}>
              {pending ? "Saving..." : "Publish"}
            </button>
          </>
        )}
      </div>
    </form>
    {post?.kind === "event" ? (
      <form
        action={deleteEvent}
        onSubmit={(event) => {
          if (!window.confirm("Permanently delete this event? This cannot be undone.")) event.preventDefault();
        }}
        style={{ maxWidth: 820, marginTop: 16 }}
      >
        <input type="hidden" name="id" value={post.id} />
        <button type="submit" className="btn btn-ghost">
          Delete permanently
        </button>
      </form>
    ) : null}
    </>
  );
}

function AreaField({
  label,
  name,
  value,
  error,
  height,
}: {
  label: string;
  name: string;
  value: string;
  error?: string;
  height: number;
}) {
  const id = `f-${name}`;
  return (
    <div className="field-block">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        name={name}
        className="input-el"
        style={{ height, lineHeight: 1.5, padding: "14px 18px", resize: "vertical" }}
        defaultValue={value}
        aria-invalid={error ? true : undefined}
      />
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}
