-- =============================================================================
-- Chaldean World — Community Preservation, Verification & Dialect Atlas (003)
-- Enables:
-- 1. Dialect Passport with demographic age & open preservation consent.
-- 2. English-first elicitation metadata (addressee context, pack id).
-- 3. Community Listen & Verify system (upvotes, flags, listener phonetic transcripts).
-- =============================================================================

-- 1. Upgrade speaker_profiles with demographics & ethical consent
alter table public.speaker_profiles
  add column if not exists age_group text default 'unspecified' check (age_group in ('under_30', '30_49', '50_69', '70_plus', 'unspecified')),
  add column if not exists fluency text default 'native' check (fluency in ('native', 'fluent', 'heritage', 'learner')),
  add column if not exists consent_granted boolean not null default true;

-- 2. Upgrade training_recordings with English prompt focus, addressee context & community moderation
alter table public.training_recordings
  add column if not exists addressee_context text,
  add column if not exists pack_id text default 'pack-greetings',
  add column if not exists status text not null default 'pending' check (status in ('pending', 'verified', 'flagged')),
  add column if not exists upvotes integer not null default 0,
  add column if not exists flags integer not null default 0;

create index if not exists idx_training_recordings_feed
  on public.training_recordings (status, created_at desc);

create index if not exists idx_training_recordings_dialect_prompt
  on public.training_recordings (dialect, prompt_id);

-- 3. Community Reviews Table (Listen & Verify engine)
create table if not exists public.recording_reviews (
  id uuid primary key default gen_random_uuid(),
  recording_id uuid not null references public.training_recordings(id) on delete cascade,
  vote text not null check (vote in ('up', 'flag')),
  suggested_sureth text,
  reviewer_dialect text,
  created_at timestamptz not null default now()
);

create index if not exists idx_recording_reviews_rec
  on public.recording_reviews (recording_id, created_at desc);

-- 4. Secure RLS Policies for Community Reviews
alter table public.recording_reviews enable row level security;

drop policy if exists "Anyone can read reviews" on public.recording_reviews;
create policy "Anyone can read reviews"
  on public.recording_reviews for select using (true);

drop policy if exists "Anyone can submit reviews" on public.recording_reviews;
create policy "Anyone can submit reviews"
  on public.recording_reviews for insert with check (true);

-- 5. Helper function to atomically record an upvote or flag
create or replace function public.vote_on_recording(
  rec_id uuid,
  vote_type text,
  suggested_text text default null,
  rev_dialect text default null
)
returns void
language plpgsql
security definer
as $$
begin
  insert into public.recording_reviews (recording_id, vote, suggested_sureth, reviewer_dialect)
  values (rec_id, vote_type, suggested_text, rev_dialect);

  if vote_type = 'up' then
    update public.training_recordings
    set upvotes = upvotes + 1,
        status = case when upvotes + 1 >= 2 and flags = 0 then 'verified' else status end
    where id = rec_id;
  elsif vote_type = 'flag' then
    update public.training_recordings
    set flags = flags + 1,
        status = case when flags + 1 >= 3 then 'flagged' else status end
    where id = rec_id;
  end if;
end;
$$;
