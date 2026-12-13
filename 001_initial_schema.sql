-- CEPCOM starter schema. Run in Supabase SQL Editor after creating a project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  email text not null,
  bio text default '',
  interests text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text,
  category text not null check (category in ('projects','open-days','exchange','competitions','other')),
  description text,
  location text,
  deadline date,
  source_url text not null,
  source_name text,
  verified boolean not null default false,
  status text not null default 'pending' check (status in ('pending','published','archived','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  item_type text not null check (item_type in ('certificate','project','experience','achievement')),
  description text default '',
  file_path text,
  issued_at date,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.opportunities enable row level security;
alter table public.portfolio_items enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Published opportunities are public" on public.opportunities for select using (status = 'published');
create policy "Users can read own portfolio items" on public.portfolio_items for select using (auth.uid() = user_id);
create policy "Users can add own portfolio items" on public.portfolio_items for insert with check (auth.uid() = user_id);
create policy "Users can update own portfolio items" on public.portfolio_items for update using (auth.uid() = user_id);
create policy "Users can delete own portfolio items" on public.portfolio_items for delete using (auth.uid() = user_id);

-- Create a private Storage bucket named "portfolio-files" in Supabase Dashboard.
-- Add Storage policies allowing authenticated users to access only their own folder.
-- Never expose service-role keys in browser code.
