-- Run as the database owner. Proves what a logged-in player can see.
-- Sem (JO17-1) must not see JO17-2. Attendance stays off the teammate profile.

select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
set role website;

select id, name, shirt_number, age, matches, goals, assists, yellow_cards, red_cards
from player_profile
order by shirt_number;

select id, attendance from player_self;

select count(*) as development_points from development_points;

select count(*) as other_team_players from players where team_id = 2;

reset role;
