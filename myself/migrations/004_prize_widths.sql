alter table public.prize_results drop constraint if exists prize_results_number_width_check;
alter table public.prize_results add constraint prize_results_number_width_check check (number_width between 1 and 6);
