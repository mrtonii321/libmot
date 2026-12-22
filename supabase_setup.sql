-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- One table holds votes, suggestions and aggregated counts. No names or phone numbers.

create table if not exists public.events (
  id          bigserial primary key,
  created_at  timestamptz not null default now(),
  kind        text not null,
  feature     text,
  answer      text,
  text_value  text,
  session_id  text not null
);

-- Lock the table: only the server (service key) can read or write it.
alter table public.events enable row level security;

-- Keep 30 days only.
create or replace function public.cleanup_events()
returns void
language sql
as $$
  delete from public.events where created_at < now() - interval '30 days';
$$;

-- Run the cleanup every night at 03:00 UTC.
-- Needs the pg_cron extension: Database > Extensions > enable pg_cron, then run this line.
select cron.schedule('cleanup-events', '0 3 * * *', 'select public.cleanup_events()');

-- Quick check: counts of votes per feature (run any time).
-- select feature, answer, count(*) from public.events where kind = 'vote' group by feature, answer order by feature;
