-- Run this in Supabase SQL Editor before enabling central registration storage.
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  study_level text,
  department text not null,
  motivation text not null,
  status text not null default 'pending' check (status in ('pending','accepted','rejected')),
  created_at timestamptz not null default now()
);

alter table public.registrations enable row level security;
-- Public visitors may submit applications only. Do not enable public SELECT.
create policy "Anyone can submit an application" on public.registrations
  for insert to anon, authenticated with check (true);
-- Admin reading/updating should be implemented with authenticated admin roles before launch.
