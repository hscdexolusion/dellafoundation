-- Events and news: run once in the Supabase SQL editor, AFTER schema.sql and team-area.sql.

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('event', 'news')),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 120),
  title text not null check (char_length(title) between 3 and 150),
  summary text not null check (char_length(summary) between 10 and 300),
  body text not null check (char_length(body) between 10 and 20000),
  status text not null default 'draft' check (status in ('draft', 'published')),
  event_starts_at timestamptz,
  event_ends_at timestamptz,
  location text check (location is null or char_length(location) <= 150),
  image_path text,
  image_alt text check (image_alt is null or char_length(image_alt) <= 200),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (kind = 'news' or event_starts_at is not null)
);

create index if not exists posts_kind_status_idx on public.posts (kind, status, published_at);
create index if not exists posts_event_start_idx on public.posts (event_starts_at);

-- Only the server (service role) reads and writes posts. The public keys are blocked.
alter table public.posts enable row level security;
revoke all on public.posts from anon, authenticated;

-- Public image storage. Only image files are uploaded, and the app checks each file's contents.
insert into storage.buckets (id, name, public) values ('site-media', 'site-media', true)
on conflict (id) do nothing;

-- Allow the new audit actions for content changes.
alter table public.audit_log drop constraint if exists audit_log_action_check;
alter table public.audit_log add constraint audit_log_action_check check (action in (
  'view_submission', 'mark_handled', 'mark_new', 'save_note', 'export_subscribers',
  'create_post', 'edit_post', 'publish_post', 'unpublish_post', 'delete_post'
));
