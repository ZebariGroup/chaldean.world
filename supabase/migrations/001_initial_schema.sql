-- =============================================================================
-- Chaldean World v2 — Initial Hosted Supabase Schema
-- Run this in Supabase SQL Editor (Project -> SQL Editor -> New Query)
-- =============================================================================

-- 1. User Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  role text not null default 'learner' check (role in ('learner', 'contributor', 'admin')),
  -- Learning & accessibility preferences
  daily_goal integer not null default 3 check (daily_goal between 1 and 20),
  show_script boolean not null default false,
  theme text not null default 'system' check (theme in ('system', 'light', 'dark')),
  text_scale text not null default 'normal' check (text_scale in ('normal', 'large', 'xl')),
  dialect_pref text not null default 'General',
  audio_enabled boolean not null default true,
  fallback_tts boolean not null default false,
  -- Core stats
  xp integer not null default 0,
  level integer not null default 1,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  streak_freeze_used boolean not null default false,
  last_study_date date,
  daily_progress integer not null default 0,
  total_study_minutes integer not null default 0,
  badges jsonb not null default '[]'::jsonb,
  mastered_letters text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Lesson Progress
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id integer not null,
  best_score integer not null default 100 check (best_score between 0 and 100),
  attempts integer not null default 1,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- 3. Spaced Repetition Word Reviews (SM-2)
create table if not exists public.word_reviews (
  user_id uuid not null references auth.users(id) on delete cascade,
  word_id text not null,
  ease_factor double precision not null default 2.5,
  interval_days integer not null default 1,
  repetitions integer not null default 0,
  correct_count integer not null default 0,
  incorrect_count integer not null default 0,
  last_reviewed_at timestamptz not null default now(),
  next_review_at timestamptz not null default (now() + interval '1 day'),
  primary key (user_id, word_id)
);

create index if not exists idx_word_reviews_due
  on public.word_reviews (user_id, next_review_at);

-- 4. Favorite Words
create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  word_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, word_id)
);

-- 5. Daily Study Activity Log (for weekly progress chart & history)
create table if not exists public.study_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null,
  xp_earned integer not null default 0,
  lessons_completed integer not null default 0,
  reviews_completed integer not null default 0,
  minutes_studied integer not null default 0,
  primary key (user_id, activity_date)
);

-- 6. Native-Speaker Audio Recordings (Built-in Voice Studio)
create table if not exists public.audio_recordings (
  id uuid primary key default gen_random_uuid(),
  word_id text not null,
  speaker_name text not null,
  dialect text not null default 'Nineveh Plains',
  gender text not null default 'unspecified' check (gender in ('male', 'female', 'unspecified')),
  storage_path text not null,
  public_url text not null,
  status text not null default 'approved' check (status in ('pending', 'approved', 'rejected')),
  recorded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_audio_recordings_word_status
  on public.audio_recordings (word_id, status);

-- =============================================================================
-- Auto-create profile row when a new user signs up
-- =============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Auto-update updated_at timestamp on profiles
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- =============================================================================
-- Row-Level Security (RLS)
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.word_reviews enable row level security;
alter table public.favorites enable row level security;
alter table public.study_activity enable row level security;
alter table public.audio_recordings enable row level security;

-- Profiles: users read/update only their own row (role cannot be self-escalated)
drop policy if exists "Users view own profile" on public.profiles;
create policy "Users view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'learner');

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

-- Lesson progress: users manage only their own rows
drop policy if exists "Users manage own lesson progress" on public.lesson_progress;
create policy "Users manage own lesson progress"
  on public.lesson_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Word reviews: users manage only their own rows
drop policy if exists "Users manage own word reviews" on public.word_reviews;
create policy "Users manage own word reviews"
  on public.word_reviews for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Favorites: users manage only their own rows
drop policy if exists "Users manage own favorites" on public.favorites;
create policy "Users manage own favorites"
  on public.favorites for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Study activity: users manage only their own rows
drop policy if exists "Users manage own study activity" on public.study_activity;
create policy "Users manage own study activity"
  on public.study_activity for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Audio recordings: everyone can listen to approved recordings
drop policy if exists "Anyone can read approved audio" on public.audio_recordings;
create policy "Anyone can read approved audio"
  on public.audio_recordings for select
  using (
    status = 'approved'
    or recorded_by = auth.uid()
    or exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin', 'contributor')
    )
  );

-- Contributors and admins can upload new recordings
drop policy if exists "Contributors and admins insert audio" on public.audio_recordings;
create policy "Contributors and admins insert audio"
  on public.audio_recordings for insert
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin', 'contributor')
    )
  );

-- Admins can moderate/delete any recording; contributors can delete their own
drop policy if exists "Admins manage audio recordings" on public.audio_recordings;
create policy "Admins manage audio recordings"
  on public.audio_recordings for update
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

drop policy if exists "Admins or owners delete audio recordings" on public.audio_recordings;
create policy "Admins or owners delete audio recordings"
  on public.audio_recordings for delete
  using (
    recorded_by = auth.uid()
    or exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- =============================================================================
-- Storage Bucket for Native Pronunciations
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('pronunciations', 'pronunciations', true)
on conflict (id) do nothing;

drop policy if exists "Public can listen to pronunciations" on storage.objects;
create policy "Public can listen to pronunciations"
  on storage.objects for select
  using (bucket_id = 'pronunciations');

drop policy if exists "Contributors and admins upload pronunciations" on storage.objects;
create policy "Contributors and admins upload pronunciations"
  on storage.objects for insert
  with check (
    bucket_id = 'pronunciations'
    and exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin', 'contributor')
    )
  );

drop policy if exists "Admins delete pronunciations" on storage.objects;
create policy "Admins delete pronunciations"
  on storage.objects for delete
  using (
    bucket_id = 'pronunciations'
    and exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );
