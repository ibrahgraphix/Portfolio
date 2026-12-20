-- Optional Supabase schema for storing contact form submissions.
-- Server-side writes use SUPABASE_SERVICE_ROLE_KEY, so RLS stays enabled
-- with no public read/write policies.

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 180),
  subject text not null check (subject in ('Job opportunity', 'Freelance project', 'Collaboration', 'Other')),
  message text not null check (char_length(message) between 10 and 4000),
  page text not null default '/contact',
  submitted_at timestamptz not null default now()
);

alter table public.messages enable row level security;
