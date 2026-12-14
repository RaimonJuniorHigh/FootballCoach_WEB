-- Fictional squad for the player website. Local password for every account is fontys.
-- That password stays in this dev database. It is not a Supabase credential.
-- Sem and Noah can log in. The coach user only fills teams.owner_id.

insert into clubs (id, name, initials)
overriding system value
values (1, 'sv Budel', 'SB');

insert into auth.users (id, email, password_hash)
values
  ('11111111-1111-1111-1111-111111111111', 'coach@svbudel.nl', crypt('fontys', gen_salt('bf'))),
  ('22222222-2222-2222-2222-222222222222', 'sem@test.nl', crypt('fontys', gen_salt('bf'))),
  ('33333333-3333-3333-3333-333333333333', 'noah@test.nl', crypt('fontys', gen_salt('bf'))),
  ('44444444-4444-4444-4444-444444444444', 'ander@test.nl', crypt('fontys', gen_salt('bf')));

insert into profiles (user_id, notifications, language)
values
  ('22222222-2222-2222-2222-222222222222', false, 'nl'),
  ('33333333-3333-3333-3333-333333333333', true, 'nl'),
  ('44444444-4444-4444-4444-444444444444', true, 'nl');

insert into teams (id, name, training_days, session_minutes, invite_code, owner_id)
overriding system value
values
  (1, 'JO17-1', array['tuesday', 'thursday'], 75, 'JO17-1-LOCAL', '11111111-1111-1111-1111-111111111111'),
  (2, 'JO17-2', array['wednesday'], 60, 'JO17-2-LOCAL', '11111111-1111-1111-1111-111111111111');

insert into players (id, team_id, account_id, name, position, shirt_number, birth_date, attendance)
overriding system value
values
  (1, 1, null, 'Daan Verhoeven', 'keeper', 1, date '2010-06-01', '100'),
  (2, 1, '33333333-3333-3333-3333-333333333333', 'Noah Bakker', 'right-back', 2, date '2010-06-01', '92'),
  (3, 1, null, 'Thijs Peeters', 'centre-back', 3, date '2010-06-01', '75'),
  (4, 1, null, 'Ruben Geurts', 'centre-back', 4, date '2011-03-01', '96'),
  (5, 1, null, 'Jesse Daniëls', 'midfielder', 6, date '2010-06-01', '88'),
  (6, 1, null, 'Bram Maas', 'midfielder', 8, date '2011-03-01', '100'),
  (7, 1, null, 'Mees Koolen', 'left-wing', 10, date '2010-06-01', '92'),
  (8, 1, null, 'Luuk Bekkers', 'striker', 11, date '2010-06-01', '96'),
  (9, 1, '22222222-2222-2222-2222-222222222222', 'Sem de Vries', 'right-wing', 7, date '2010-06-01', '96'),
  (20, 2, '44444444-4444-4444-4444-444444444444', 'Frits Anders', 'midfielder', 6, date '2010-06-01', '80');

insert into matches (id, team_id, opponent, played_on, home, goals_for, goals_against)
overriding system value
select
  g,
  1,
  'Tegenstander ' || g,
  date '2026-08-01' + (g * 7),
  g % 2 = 0,
  2,
  1
from generate_series(1, 12) as g;

-- matches, goals, assists, yellow cards and red cards follow the website mock.
-- All cards for a player sit on his first match. The profile reads the sum.
insert into match_players (match_id, player_id, minutes, goals, assists, yellow_cards, red_cards)
select
  g.n,
  s.player_id,
  90,
  case when g.n <= s.goals then 1 else 0 end,
  case when g.n <= s.assists then 1 else 0 end,
  case when g.n = 1 then s.yellow_cards else 0 end,
  case when g.n = 1 then s.red_cards else 0 end
from (
  values
    (1, 12, 0, 0, 1, 0),
    (2, 11, 1, 3, 2, 0),
    (3, 8, 1, 0, 3, 1),
    (4, 12, 2, 1, 1, 0),
    (5, 10, 3, 5, 0, 0),
    (6, 12, 4, 6, 2, 0),
    (7, 11, 7, 4, 0, 0),
    (8, 12, 11, 2, 1, 0),
    (9, 12, 5, 7, 1, 0)
) as s(player_id, matches, goals, assists, yellow_cards, red_cards)
cross join lateral generate_series(1, s.matches) as g(n);

insert into trainings (team_id, title, focus, scheduled_on, duration_minutes, headcount, status)
values
  (1, 'Passen onder druk', 'Passing', current_date + 2, 75, 16, 'planned'),
  (1, null, null, current_date + 5, 90, null, 'empty'),
  (1, 'Positiespel 4-tegen-2', 'Positiespel', current_date - 2, 75, 15, 'done'),
  (1, 'Kopduels en standaardsituaties', 'Standaardsituaties', current_date - 5, 60, 13, 'done'),
  (1, 'Pressing als team', 'Pressing', current_date - 9, 90, 16, 'done');

insert into development_points (player_id, title, score, previous_score, opened_on)
values
  (9, 'Diepgang zoeken achter de verdediging', 2.5, 2.1, current_date - 21),
  (2, '1-tegen-1 verdedigen', 2.8, 2.8, current_date - 35);

insert into stat_types (code, label, drill)
values ('passing', 'Passing', 'Passen onder druk');

insert into position_weights (position, stat, weight)
values ('midfielder', 'passing', 1.0);

insert into club_players (name, position)
values ('Voorbeeld Speler', 'midfielder');

select setval(pg_get_serial_sequence('clubs', 'id'), (select max(id) from clubs));
select setval(pg_get_serial_sequence('teams', 'id'), (select max(id) from teams));
select setval(pg_get_serial_sequence('players', 'id'), (select max(id) from players));
select setval(pg_get_serial_sequence('matches', 'id'), (select max(id) from matches));
