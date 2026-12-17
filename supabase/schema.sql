-- Della Foundation website: database schema
-- Run this once in the Supabase SQL editor for your project.

create extension if not exists pgcrypto;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 254),
  message text not null check (char_length(message) between 10 and 2000),
  privacy_consent boolean not null check (privacy_consent = true),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.interest_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 254),
  interest text not null check (interest in ('volunteer', 'partner', 'support')),
  message text check (message is null or char_length(message) <= 2000),
  privacy_consent boolean not null check (privacy_consent = true),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) between 5 and 254),
  confirm_token_hash text,
  confirmed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists subscribers_confirm_token_hash_idx
  on public.subscribers (confirm_token_hash);

-- Lock the tables down. Row Level Security is on and no policies are created,
-- so the public anon and authenticated keys cannot read or write anything.
-- The website reads and writes through the server-side service role key only.
alter table public.contact_messages enable row level security;
alter table public.interest_submissions enable row level security;
alter table public.subscribers enable row level security;

revoke all on public.contact_messages from anon, authenticated;
revoke all on public.interest_submissions from anon, authenticated;
revoke all on public.subscribers from anon, authenticated;
