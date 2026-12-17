-- Cadence AI Text Humanizer — Supabase PostgreSQL Schema
-- Run this migration in the Supabase SQL Editor once your project is created.

create extension if not exists pgcrypto;

-- 1. User profiles table (synced with Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  preferred_mode text not null default 'standard'
    check (preferred_mode in ('standard', 'conversational', 'academic', 'professional', 'creative')),
  preferred_intensity text not null default 'balanced'
    check (preferred_intensity in ('light', 'balanced', 'deep')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Humanization history table
create table if not exists public.humanizations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  mode text not null
    check (mode in ('standard', 'conversational', 'academic', 'professional', 'creative')),
  intensity text not null
    check (intensity in ('light', 'balanced', 'deep')),
  original_text text not null check (char_length(original_text) > 0),
  humanized_text text not null check (char_length(humanized_text) > 0),
  original_score integer not null check (original_score between 0 and 100),
  humanized_score integer not null check (humanized_score between 0 and 100),
  cues_removed integer not null default 0 check (cues_removed >= 0),
  edits jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists humanizations_user_created_idx
  on public.humanizations (user_id, created_at desc);

-- 3. Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists humanizations_set_updated_at on public.humanizations;
create trigger humanizations_set_updated_at
  before update on public.humanizations
  for each row execute function public.set_updated_at();

-- 4. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.humanizations enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users can view their own humanizations" on public.humanizations;
create policy "Users can view their own humanizations"
  on public.humanizations for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own humanizations" on public.humanizations;
create policy "Users can insert their own humanizations"
  on public.humanizations for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own humanizations" on public.humanizations;
create policy "Users can update their own humanizations"
  on public.humanizations for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own humanizations" on public.humanizations;
create policy "Users can delete their own humanizations"
  on public.humanizations for delete
  using (auth.uid() = user_id);
