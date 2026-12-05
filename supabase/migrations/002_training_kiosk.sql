-- =============================================================================
-- Chaldean World — Elder Recording Kiosk & Voice AI Training Schema (002)
-- Run this in Supabase SQL Editor right after 001_initial_schema.sql
-- Enables passwordless mobile phone recording for parents + direct GPU pulling.
-- =============================================================================

-- 1. Speaker Localization Profiles (Questionnaire answers per parent/elder)
create table if not exists public.speaker_profiles (
  id uuid primary key default gen_random_uuid(),
  speaker_key text unique not null, -- e.g. 'baba', 'yima', or slug
  speaker_name text not null,
  role_label text not null default 'Parent', -- Baba, Yima, Elder, Relative
  dialect text not null default 'Tel Keppe',
  village_origin text,
  grew_up_where text,
  loanword_style text default 'natural_mix', -- pure_village | natural_mix | diaspora_mix
  prefers_script boolean not null default false,
  pronunciation_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Cloud Training Recordings (Words, Sentences, Stories)
create table if not exists public.training_recordings (
  id uuid primary key default gen_random_uuid(),
  deck text not null check (deck in ('word', 'sentence', 'idiom', 'story')),
  prompt_id text not null,
  speaker_key text not null,
  speaker_name text not null,
  dialect text not null default 'Tel Keppe',
  sureth_text text not null,
  phonetic_text text,
  english_text text,
  speaker_note text,
  duration_ms integer,
  storage_path text not null,
  public_url text not null,
  mime_type text default 'audio/webm',
  created_at timestamptz not null default now()
);

create index if not exists idx_training_recordings_speaker
  on public.training_recordings (speaker_key, deck, created_at desc);

create index if not exists idx_training_recordings_prompt
  on public.training_recordings (prompt_id, speaker_key);

-- 3. Sayings, Idioms & Figures of Speech (Mathle / ܡܬܠܐ)
create table if not exists public.custom_idioms (
  id uuid primary key default gen_random_uuid(),
  speaker_key text not null,
  speaker_name text not null,
  dialect text not null default 'Tel Keppe',
  title text not null,
  sureth_saying text,
  literal_english text,
  real_meaning text,
  when_used text,
  duration_ms integer,
  storage_path text not null,
  public_url text not null,
  mime_type text default 'audio/webm',
  created_at timestamptz not null default now()
);

create index if not exists idx_custom_idioms_speaker
  on public.custom_idioms (speaker_key, created_at desc);

-- =============================================================================
-- Row-Level Security (Training Kiosk Mode)
-- Designed so elderly parents can record straight from their phones without
-- passwords/logins during your family data-collection phase.
-- When you later launch publicly, tighten INSERT policies to authenticated roles.
-- =============================================================================
alter table public.speaker_profiles enable row level security;
alter table public.training_recordings enable row level security;
alter table public.custom_idioms enable row level security;

drop policy if exists "Kiosk read speaker profiles" on public.speaker_profiles;
create policy "Kiosk read speaker profiles"
  on public.speaker_profiles for select using (true);

drop policy if exists "Kiosk upsert speaker profiles" on public.speaker_profiles;
create policy "Kiosk upsert speaker profiles"
  on public.speaker_profiles for insert with check (true);

drop policy if exists "Kiosk update speaker profiles" on public.speaker_profiles;
create policy "Kiosk update speaker profiles"
  on public.speaker_profiles for update using (true) with check (true);

drop policy if exists "Kiosk read training recordings" on public.training_recordings;
create policy "Kiosk read training recordings"
  on public.training_recordings for select using (true);

drop policy if exists "Kiosk insert training recordings" on public.training_recordings;
create policy "Kiosk insert training recordings"
  on public.training_recordings for insert with check (true);

drop policy if exists "Kiosk delete training recordings" on public.training_recordings;
create policy "Kiosk delete training recordings"
  on public.training_recordings for delete using (true);

drop policy if exists "Kiosk read custom idioms" on public.custom_idioms;
create policy "Kiosk read custom idioms"
  on public.custom_idioms for select using (true);

drop policy if exists "Kiosk insert custom idioms" on public.custom_idioms;
create policy "Kiosk insert custom idioms"
  on public.custom_idioms for insert with check (true);

-- =============================================================================
-- Dedicated Cloud Storage Bucket for Voice AI Training Audio
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('training-audio', 'training-audio', true)
on conflict (id) do nothing;

drop policy if exists "Public read training audio" on storage.objects;
create policy "Public read training audio"
  on storage.objects for select
  using (bucket_id = 'training-audio');

drop policy if exists "Kiosk upload training audio" on storage.objects;
create policy "Kiosk upload training audio"
  on storage.objects for insert
  with check (bucket_id = 'training-audio');

drop policy if exists "Kiosk delete training audio" on storage.objects;
create policy "Kiosk delete training audio"
  on storage.objects for delete
  using (bucket_id = 'training-audio');
