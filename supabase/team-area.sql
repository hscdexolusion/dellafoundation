-- Team area: run this once in the Supabase SQL editor, AFTER supabase/schema.sql.

-- Track handling and private notes on submissions
alter table public.contact_messages add column if not exists handled_at timestamptz;
alter table public.contact_messages add column if not exists note text
  check (note is null or char_length(note) <= 2000);

alter table public.interest_submissions add column if not exists handled_at timestamptz;
alter table public.interest_submissions add column if not exists note text
  check (note is null or char_length(note) <= 2000);

-- Named team members. A Supabase Auth user can only use the team area if a row exists here.
create table if not exists public.team_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 100),
  active boolean not null default true,
  added_at timestamptz not null default now()
);

-- Record of sensitive actions: who opened a submission, changed its status, or exported subscribers.
create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  team_user_id uuid references auth.users(id) on delete set null,
  action text not null check (action in ('view_submission', 'mark_handled', 'mark_new', 'save_note', 'export_subscribers')),
  target text,
  created_at timestamptz not null default now()
);

alter table public.team_members enable row level security;
alter table public.audit_log enable row level security;
revoke all on public.team_members from anon, authenticated;
revoke all on public.audit_log from anon, authenticated;
