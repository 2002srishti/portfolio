-- Supabase/PostgreSQL schema for the portfolio contact form.
-- Run this through Flyway or paste it into Supabase's SQL Editor.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 254),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can submit a contact message" on public.contact_messages;
create policy "Anyone can submit a contact message"
  on public.contact_messages
  for insert
  to anon
  with check (
    char_length(trim(name)) between 1 and 120
    and char_length(trim(email)) between 3 and 254
    and char_length(trim(message)) between 1 and 5000
  );

grant insert on table public.contact_messages to anon;
revoke select, insert, update, delete on table public.contact_messages from authenticated;
revoke select, update, delete on table public.contact_messages from anon;
