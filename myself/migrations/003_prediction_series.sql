alter table public.predictions add column if not exists predicted_series text;
alter table public.predictions add column if not exists series_match boolean;
