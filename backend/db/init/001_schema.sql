-- Local model for the player website.
--
-- Supabase already has: teams, players, matches, match_players, drill_results,
-- stat_types, position_weights, club_players.
-- teams.owner_id is the coach (auth.users). The website does not log in as that coach.
--
-- Not in Supabase yet, added here so the website can be built against them:
--   auth.users              local stand-in for Supabase Auth. Do not create this on Supabase.
--   auth.users.password_hash  local only. Supabase Auth keeps the password.
--   profiles                notifications and language for the account page.
--   clubs                   name on the login page. There is no clubs table in Supabase.
--   players.account_id      the player login. Not teams.owner_id.
--   players.shirt_number    rugnummer on the team list and the profile.
--   players.birth_date      the profile shows age; the date is stored, age is calculated.
--   match_players.yellow_cards, match_players.red_cards
--   trainings               the website only shows sessions. The coach plans them in the app.
--   development_points      personal. Not shown on a teammate profile.
--
-- When Supabase is ready: add the columns and views there, point players.account_id
-- and teams.owner_id at auth.users, and skip this local auth schema.

create extension if not exists pgcrypto;

create schema if not exists auth;

create table auth.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null
);

-- Same setting Supabase reads from a JWT. Locally a session sets it with set_config.
create or replace function auth.uid()
returns uuid
language sql
stable
as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
$$;

create table clubs (
  id bigint generated always as identity primary key,
  name text not null,
  initials text not null
);

create table profiles (
  user_id uuid primary key references auth.users (id),
  notifications boolean not null default true,
  language text not null default 'nl'
);

create table teams (
  id bigint generated always as identity primary key,
  name text not null,
  training_days text[] not null default '{}',
  session_minutes integer not null,
  invite_code text not null unique,
  owner_id uuid not null references auth.users (id),
  created_at timestamptz not null default now()
);

comment on column teams.owner_id is 'Coach account. The player website does not log in with this.';

create table players (
  id bigint generated always as identity primary key,
  team_id bigint not null references teams (id),
  account_id uuid unique references auth.users (id),
  name text not null,
  position text not null,
  shirt_number integer,
  birth_date date,
  attendance text not null default '',
  created_at timestamptz not null default now()
);

comment on column players.account_id is 'Player login. Not in Supabase yet. Null until the player has an account.';
comment on column players.shirt_number is 'Not in Supabase yet. Shown as rugnummer.';
comment on column players.birth_date is 'Not in Supabase yet. The website shows age, calculated from this date.';
comment on column players.attendance is 'In Supabase already. Personal. Teammates do not receive this column.';

create table matches (
  id bigint generated always as identity primary key,
  team_id bigint not null references teams (id),
  opponent text not null,
  played_on date not null,
  home boolean not null,
  goals_for integer not null,
  goals_against integer not null
);

create table match_players (
  match_id bigint not null references matches (id),
  player_id bigint not null references players (id),
  minutes integer not null,
  goals integer not null,
  assists integer not null,
  yellow_cards integer not null default 0,
  red_cards integer not null default 0,
  primary key (match_id, player_id)
);

comment on column match_players.yellow_cards is 'Not in Supabase yet. The profile sums these rows.';
comment on column match_players.red_cards is 'Not in Supabase yet. The profile sums these rows.';

create table drill_results (
  id bigint generated always as identity primary key,
  player_id bigint not null references players (id),
  stat text not null,
  drill text not null,
  attempts integer not null,
  successes integer not null,
  recorded_on date not null
);

create table stat_types (
  code text primary key,
  label text not null,
  drill text not null
);

create table position_weights (
  position text not null,
  stat text not null references stat_types (code),
  weight numeric not null,
  primary key (position, stat)
);

create table club_players (
  id bigint generated always as identity primary key,
  name text not null,
  position text not null
);

comment on table club_players is 'Present in Supabase. This is not the team squad the website lists.';

create table trainings (
  id bigint generated always as identity primary key,
  team_id bigint not null references teams (id),
  title text,
  focus text,
  scheduled_on date not null,
  duration_minutes integer not null,
  headcount integer,
  status text not null check (status in ('planned', 'empty', 'done'))
);

comment on table trainings is 'Not in Supabase yet. The website shows planned, empty and done sessions.';

create table development_points (
  id bigint generated always as identity primary key,
  player_id bigint not null references players (id),
  title text not null,
  score numeric(2, 1) not null,
  previous_score numeric(2, 1),
  opened_on date not null
);

comment on table development_points is 'Not in Supabase yet. Personal. A teammate profile does not show these.';

-- Team of the logged-in player. Definer so the lookup does not recurse through RLS.
create or replace function app_player_team_id()
returns bigint
language sql
stable
security definer
set search_path = public
as $$
  select team_id from players where account_id = auth.uid();
$$;

-- Public teammate profile. Numbers come from match_players, not from the application.
create view player_profile
with (security_invoker = true) as
select
  p.id,
  p.team_id,
  p.account_id,
  p.name,
  p.shirt_number,
  p.position,
  p.birth_date,
  extract(year from age(current_date, p.birth_date))::integer as age,
  count(mp.match_id)::integer as matches,
  coalesce(sum(mp.goals), 0)::integer as goals,
  coalesce(sum(mp.assists), 0)::integer as assists,
  coalesce(sum(mp.yellow_cards), 0)::integer as yellow_cards,
  coalesce(sum(mp.red_cards), 0)::integer as red_cards
from players p
left join match_players mp on mp.player_id = p.id
group by p.id;

comment on view player_profile is 'Shape of the player page. Omits attendance and development points.';

-- Own attendance. Runs as the owner, and the filter keeps it to the logged-in player.
create view player_self as
select p.id, p.name, p.attendance
from players p
where p.account_id = auth.uid();

comment on view player_self is 'Personal attendance for the logged-in player only.';

create role website nologin;

grant usage on schema public to website;
grant usage on schema auth to website;
grant execute on function auth.uid() to website;
grant execute on function app_player_team_id() to website;

grant select on clubs, teams to website;
grant select (id, team_id, account_id, name, position, shirt_number, birth_date, created_at)
  on players to website;
grant select on player_profile, player_self, matches, match_players, trainings, profiles, development_points to website;
grant select on drill_results, stat_types, position_weights, club_players to website;

alter table teams enable row level security;
alter table teams force row level security;
alter table players enable row level security;
alter table players force row level security;
alter table matches enable row level security;
alter table matches force row level security;
alter table match_players enable row level security;
alter table match_players force row level security;
alter table trainings enable row level security;
alter table trainings force row level security;
alter table profiles enable row level security;
alter table profiles force row level security;
alter table development_points enable row level security;
alter table development_points force row level security;
alter table drill_results enable row level security;
alter table drill_results force row level security;

create policy own_team on teams
  for select to website
  using (id = app_player_team_id());

create policy players_of_own_team on players
  for select to website
  using (team_id = app_player_team_id());

create policy matches_of_own_team on matches
  for select to website
  using (team_id = app_player_team_id());

create policy match_players_of_own_team on match_players
  for select to website
  using (player_id in (select id from players));

create policy trainings_of_own_team on trainings
  for select to website
  using (team_id = app_player_team_id());

create policy own_profile on profiles
  for select to website
  using (user_id = auth.uid());

create policy own_development_points on development_points
  for select to website
  using (player_id in (select id from players where account_id = auth.uid()));

create policy own_drill_results on drill_results
  for select to website
  using (player_id in (select id from players where account_id = auth.uid()));

alter table stat_types enable row level security;
alter table stat_types force row level security;
alter table position_weights enable row level security;
alter table position_weights force row level security;
alter table club_players enable row level security;
alter table club_players force row level security;

create policy reference_stat_types on stat_types
  for select to website
  using (true);

create policy reference_position_weights on position_weights
  for select to website
  using (true);

create policy reference_club_players on club_players
  for select to website
  using (true);
