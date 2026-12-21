create unique index if not exists prize_results_identity_idx
on public.prize_results(draw_id,prize_rank,coalesce(series,''),winning_number);

insert into public.draw_schedules(draw_key,display_name,number_width,timezone,scheduled_time)
values
 ('dear_nagaland_1pm','Dear 1 PM',5,'Asia/Kolkata','13:00'),
 ('kerala_3pm','Kerala 3 PM',6,'Asia/Kolkata','15:00'),
 ('dear_sikkim_6pm','Dear 6 PM',5,'Asia/Kolkata','18:00'),
 ('dear_nagaland_8pm','Dear 8 PM',5,'Asia/Kolkata','20:00')
on conflict(draw_key) do nothing;
