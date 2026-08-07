create table if not exists public.tournament_state (
  id text primary key,
  matches jsonb not null,
  version bigint not null default 1 check (version > 0),
  updated_at timestamptz not null default now()
);

alter table public.tournament_state enable row level security;

revoke all on table public.tournament_state from anon, authenticated;
