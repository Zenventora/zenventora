create extension if not exists pgcrypto;

create table if not exists public.draw_schedules (
  id uuid primary key default gen_random_uuid(),
  draw_key text not null unique,
  display_name text not null,
  number_width smallint not null check (number_width in (5,6)),
  timezone text not null default 'Asia/Kolkata',
  scheduled_time time,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.draws (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.draw_schedules(id),
  draw_date date not null,
  draw_id text not null,
  scheduled_at timestamptz,
  published_at timestamptz,
  source_url text,
  source_sha256 text,
  source_status text not null default 'unverified' check (source_status in ('unverified','verified','rejected')),
  source_notes text,
  created_at timestamptz not null default now(),
  unique(schedule_id, draw_date, draw_id)
);

create table if not exists public.prize_results (
  id uuid primary key default gen_random_uuid(),
  draw_id uuid not null references public.draws(id) on delete cascade,
  prize_rank smallint not null check (prize_rank >= 1),
  series text,
  winning_number text not null,
  number_width smallint not null check (number_width in (5,6)),
  verification_status text not null default 'unverified' check (verification_status in ('unverified','verified','rejected')),
  verified_at timestamptz,
  verified_by text,
  created_at timestamptz not null default now(),
  check (winning_number ~ '^[0-9]+$'),
  check (length(winning_number) = number_width),
  unique(draw_id, prize_rank, series, winning_number)
);

create table if not exists public.prediction_runs (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.draw_schedules(id),
  target_draw_date date not null,
  model_name text not null,
  model_version text not null,
  training_cutoff timestamptz not null,
  dataset_sha256 text not null,
  parameters jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  status text not null default 'locked' check (status in ('locked','scored','invalidated'))
);

create table if not exists public.predictions (
  id uuid primary key default gen_random_uuid(),
  prediction_run_id uuid not null references public.prediction_runs(id) on delete cascade,
  candidate_rank smallint not null check (candidate_rank >= 1),
  predicted_number text not null,
  number_width smallint not null check (number_width in (5,6)),
  predicted_at timestamptz not null default now(),
  rationale jsonb not null default '{}'::jsonb,
  exact_match boolean,
  matched_positions smallint,
  scored_at timestamptz,
  unique(prediction_run_id, candidate_rank),
  check (predicted_number ~ '^[0-9]+$'),
  check (length(predicted_number) = number_width)
);

create table if not exists public.backtest_runs (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid not null references public.draw_schedules(id),
  model_name text not null,
  model_version text not null,
  start_date date,
  end_date date,
  training_minimum integer not null,
  test_draws integer not null,
  metrics jsonb not null,
  dataset_sha256 text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.ingestion_events (
  id uuid primary key default gen_random_uuid(),
  source_url text not null,
  source_sha256 text,
  fetched_at timestamptz not null default now(),
  http_status integer,
  rows_seen integer not null default 0,
  rows_imported integer not null default 0,
  rows_rejected integer not null default 0,
  status text not null check (status in ('success','partial','failed')),
  details jsonb not null default '{}'::jsonb
);

create index if not exists draws_schedule_date_idx on public.draws(schedule_id, draw_date desc);
create index if not exists prize_results_draw_rank_idx on public.prize_results(draw_id, prize_rank);
create index if not exists predictions_target_idx on public.prediction_runs(schedule_id, target_draw_date desc);
create index if not exists backtest_schedule_date_idx on public.backtest_runs(schedule_id, end_date desc);

alter table public.draw_schedules enable row level security;
alter table public.draws enable row level security;
alter table public.prize_results enable row level security;
alter table public.prediction_runs enable row level security;
alter table public.predictions enable row level security;
alter table public.backtest_runs enable row level security;
alter table public.ingestion_events enable row level security;

-- No anon/authenticated policies are created. The private research API uses a server-side role.
revoke all on public.draw_schedules, public.draws, public.prize_results, public.prediction_runs, public.predictions, public.backtest_runs, public.ingestion_events from anon, authenticated;
grant select, insert, update, delete on public.draw_schedules, public.draws, public.prize_results, public.prediction_runs, public.predictions, public.backtest_runs, public.ingestion_events to service_role;
