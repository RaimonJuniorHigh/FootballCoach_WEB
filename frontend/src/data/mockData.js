import { isoFromToday } from '../lib/dates.js'

// Fake data, until the backend is ready.
// Later these values will come from an API instead of this file.

// The club: known before login (login page, sidebar)
export const club = {
  name: 'sv Budel',
  initials: 'SB',
}

// Mock accounts until the backend has a login endpoint. Password for all: fontys
// An account belongs to a player (playerId); name and initials come from that player.
export const mockUsers = [
  {
    id: 1, email: 'sem@test.nl', password: 'fontys', playerId: 9,
    team: 'JO17-1', notifications: false, language: 'nl',
  },
  {
    id: 2, email: 'noah@test.nl', password: 'fontys', playerId: 2,
    team: 'JO17-1', notifications: true, language: 'nl',
  },
]

// Trainings (team). "date" is ISO ('YYYY-MM-DD'), relative to today so the mock data never goes stale; "time" is 'HH:MM'.
// "duration" is the length of the slot (60, 75 or 90 min); "blocks" are its exercises in order. The coach picks
// each block's duration, in 15-min slots (15, 30, 45), so the blocks fill the training exactly.
// "status": planned (filled in by the coach) | empty (slot not filled in yet) | done (past).
// Coaches plan trainings in the native app; the web app only shows them.
export const sessions = [
  // Upcoming: the next slot is planned, the one after is not filled in yet
  { id: 1, title: 'Van passen naar afwerken', date: isoFromToday(2), time: '19:00', duration: 75, blocks: [{ drillId: 3, duration: 15 }, { drillId: 6, duration: 30 }, { drillId: 1, duration: 30 }], status: 'planned' },
  { id: 2, title: null, date: isoFromToday(5), time: '19:00', duration: 90, blocks: [], status: 'empty' },

  // Past
  { id: 4, title: 'Balbezit en de lange bal', date: isoFromToday(-2), time: '19:00', duration: 75, blocks: [{ drillId: 3, duration: 15 }, { drillId: 4, duration: 30 }, { drillId: 10, duration: 30 }], status: 'done' },
  { id: 5, title: 'Afwerken met snelheid', date: isoFromToday(-5), time: '19:00', duration: 60, blocks: [{ drillId: 9, duration: 15 }, { drillId: 2, duration: 15 }, { drillId: 1, duration: 30 }], status: 'done' },
  { id: 6, title: 'Verdedigen als team', date: isoFromToday(-9), time: '19:00', duration: 90, blocks: [{ drillId: 7, duration: 15 }, { drillId: 8, duration: 30 }, { drillId: 11, duration: 15 }, { drillId: 10, duration: 30 }], status: 'done' },
]

// Players.
// Public for teammates: name, number, position, age, stats (matches, goals, assists, cards).
// Personal (only for the player's own dashboard): attendance, trainings, developmentPoints, status.
// developmentPoints: focus (category, see constants/focus.js), drillId (the exercise assigned to this point:
// together they form the player's individual training), score (scale 1–4), previousScore (null = first reading), openedOn (ISO, relative to today).
export const players = [
  {
    id: 1, name: 'Daan Verhoeven', initials: 'DV', number: 1, position: 'keeper', age: 16,
    stats: { matches: 12, goals: 0, assists: 0, yellowCards: 1, redCards: 0 },
    attendance: 100, trainings: 12, status: 'in',
    developmentPoints: [
      { id: 1, title: 'Uitkomen bij hoge ballen', focus: 'goalkeeping', drillId: 12, score: 3.1, previousScore: 2.9, openedOn: isoFromToday(-14) },
    ],
  },
  {
    id: 2, name: 'Noah Bakker', initials: 'NB', number: 2, position: 'right-back', age: 16,
    stats: { matches: 11, goals: 1, assists: 3, yellowCards: 2, redCards: 0 },
    attendance: 92, trainings: 11, status: 'stalled',
    developmentPoints: [
      { id: 1, title: '1-tegen-1 verdedigen', focus: 'defending', drillId: 7, score: 2.8, previousScore: 2.8, openedOn: isoFromToday(-35) },
      { id: 2, title: 'Lange diagonaal, zwakke voet', focus: 'passing', drillId: 4, score: 3.4, previousScore: 2.8, openedOn: isoFromToday(-21) },
      { id: 3, title: 'Sprinten na balverlies', focus: 'speed', drillId: 9, score: 1.9, previousScore: null, openedOn: isoFromToday(-7) },
    ],
  },
  {
    id: 3, name: 'Thijs Peeters', initials: 'TP', number: 3, position: 'centre-back', age: 16,
    stats: { matches: 8, goals: 1, assists: 0, yellowCards: 3, redCards: 1 },
    attendance: 75, trainings: 9, status: 'out', developmentPoints: [],
  },
  {
    id: 4, name: 'Ruben Geurts', initials: 'RG', number: 4, position: 'centre-back', age: 15,
    stats: { matches: 12, goals: 2, assists: 1, yellowCards: 1, redCards: 0 },
    attendance: 96, trainings: 12, status: 'in', developmentPoints: [],
  },
  {
    id: 5, name: 'Jesse Daniëls', initials: 'JD', number: 6, position: 'midfielder', age: 16,
    stats: { matches: 10, goals: 3, assists: 5, yellowCards: 0, redCards: 0 },
    attendance: 88, trainings: 10, status: 'review',
    developmentPoints: [
      { id: 1, title: 'Kaatsen in één keer', focus: 'passing', drillId: 3, score: 2.4, previousScore: null, openedOn: isoFromToday(-3) },
    ],
  },
  {
    id: 9, name: 'Sem de Vries', initials: 'SV', number: 7, position: 'right-wing', age: 16,
    stats: { matches: 12, goals: 5, assists: 7, yellowCards: 1, redCards: 0 },
    attendance: 96, trainings: 12, status: 'in',
    developmentPoints: [
      { id: 1, title: 'Dribbelen in de 1-tegen-1', focus: 'dribbling', drillId: 6, score: 2.5, previousScore: 2.1, openedOn: isoFromToday(-21) },
    ],
  },
  {
    id: 6, name: 'Bram Maas', initials: 'BM', number: 8, position: 'midfielder', age: 15,
    stats: { matches: 12, goals: 4, assists: 6, yellowCards: 2, redCards: 0 },
    attendance: 100, trainings: 12, status: 'in', developmentPoints: [],
  },
  {
    id: 7, name: 'Mees Koolen', initials: 'MK', number: 10, position: 'left-wing', age: 16,
    stats: { matches: 11, goals: 7, assists: 4, yellowCards: 0, redCards: 0 },
    attendance: 92, trainings: 11, status: 'in', developmentPoints: [],
  },
  {
    id: 8, name: 'Luuk Bekkers', initials: 'LB', number: 11, position: 'striker', age: 16,
    stats: { matches: 12, goals: 11, assists: 2, yellowCards: 1, redCards: 0 },
    attendance: 96, trainings: 12, status: 'in',
    developmentPoints: [
      { id: 1, title: 'Afronden met links', focus: 'finishing', drillId: 2, score: 2.6, previousScore: 2.2, openedOn: isoFromToday(-28) },
    ],
  },
]

// Exercises (the library): the building blocks of team trainings and individual trainings.
// "focus" is one of the 8 categories (constants/focus.js). An exercise has no fixed duration:
// the coach chooses it per training (see "blocks" in sessions).
// "description" explains the exercise to the player.
// "area" and "group" are setup details for the coach app; the web app doesn't show them.
export const drills = [
  { id: 1, title: 'Afwerken na een dieptepass', description: 'Een middenvelder speelt de diepe bal; de aanvaller neemt aan in de loop en werkt binnen drie aanrakingen af.', area: 'Strafschopgebied', group: '6–8 spelers', focus: 'finishing' },
  { id: 2, title: 'Schieten met links en rechts', description: 'Om en om schieten vanaf de rand van de zestien: één keer met links, één keer met rechts.', area: 'Strafschopgebied', group: '4–8 spelers', focus: 'finishing' },
  { id: 3, title: 'Passen in driehoeken', description: 'Drie spelers passen in een driehoek en lopen na elke pass door naar de volgende pion.', area: '15 × 15 m', group: 'Drietallen', focus: 'passing' },
  { id: 4, title: 'Lange bal over de lijn', description: 'In tweetallen de bal over 30 tot 40 meter spelen, laag en strak, met beide voeten.', area: 'Halve veld', group: 'Tweetallen', focus: 'passing' },
  { id: 5, title: 'Dribbelen door een pionnenparcours', description: 'Met korte aanrakingen door het parcours, afwisselend met binnen- en buitenkant voet.', area: '20 × 10 m', group: 'Individueel', focus: 'dribbling' },
  { id: 6, title: '1-tegen-1 aanvallen', description: 'De aanvaller probeert de verdediger te passeren en over de lijn te dribbelen; na elke actie wissel je.', area: '20 × 15 m', group: 'Tweetallen', focus: 'dribbling' },
  { id: 7, title: '1-tegen-1 verdedigen: naar buiten dwingen', description: 'De verdediger staat schuin en dwingt de aanvaller naar de zijlijn, weg van het doel.', area: '20 × 15 m', group: 'Tweetallen', focus: 'defending' },
  { id: 8, title: 'Compact verdedigen 4-tegen-4', description: 'Vier verdedigers schuiven samen mee met de bal en houden de onderlinge afstand klein.', area: '40 × 30 m', group: '8 spelers', focus: 'defending' },
  { id: 9, title: 'Sprintduels over 20 meter', description: 'Twee spelers sprinten op een signaal naar een bal op 20 meter; wie er het eerst is, mag afwerken.', area: '20 m', group: 'Tweetallen', focus: 'speed' },
  { id: 10, title: 'Intervallopen met bal', description: 'Afwisselend 30 seconden versnellen met bal en 30 seconden rustig dribbelen.', area: 'Heel veld', group: 'Hele groep', focus: 'stamina' },
  { id: 11, title: 'Kracht- en stabiliteitscircuit', description: 'Een rondje planken, squats en lunges van elk 40 seconden, zonder materiaal.', area: 'Zijlijn', group: 'Hele groep', focus: 'strength' },
  { id: 12, title: 'Hoge ballen claimen', description: 'De keeper komt uit op voorzetten van beide kanten en vangt de bal op het hoogste punt.', area: 'Doelgebied', group: 'Keepers', focus: 'goalkeeping' },
  { id: 13, title: 'Reflexen op korte afstand', description: 'Snelle schoten van dichtbij; de keeper reageert vanuit een lage, gebalanceerde houding.', area: 'Doelgebied', group: 'Keepers', focus: 'goalkeeping' },
]
