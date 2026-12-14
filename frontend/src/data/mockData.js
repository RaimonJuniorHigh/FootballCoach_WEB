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

// Trainings. "date" is ISO ('YYYY-MM-DD'), relative to today so the mock data never goes stale; "time" is 'HH:MM'.
// "status": planned (filled in by the coach) | empty (slot not filled in yet) | done (past).
// Coaches plan trainings in the native app; the web app only shows them.
export const sessions = [
  // Upcoming: the next slot is planned, the one after is not filled in yet
  { id: 1, title: 'Passen onder druk', focus: 'Passing', date: isoFromToday(2), time: '19:00', duration: 75, players: 16, status: 'planned' },
  { id: 2, title: null, focus: null, date: isoFromToday(5), time: '19:00', duration: 90, players: null, status: 'empty' },

  // Past
  { id: 4, title: 'Positiespel 4-tegen-2', focus: 'Positiespel', date: isoFromToday(-2), time: '19:00', duration: 75, players: 15, status: 'done' },
  { id: 5, title: 'Kopduels en standaardsituaties', focus: 'Standaardsituaties', date: isoFromToday(-5), time: '19:00', duration: 60, players: 13, status: 'done' },
  { id: 6, title: 'Pressing als team', focus: 'Pressing', date: isoFromToday(-9), time: '19:00', duration: 90, players: 16, status: 'done' },
]

// Players.
// Public for teammates: name, number, position, age, stats (matches, goals, assists, cards).
// Personal (only for the player's own dashboard): attendance, trainings, developmentPoints, status.
// developmentPoints: focus (tag, see constants/focus.js), score (scale 1–4), previousScore (null = first reading), openedOn (ISO, relative to today).
export const players = [
  {
    id: 1, name: 'Daan Verhoeven', initials: 'DV', number: 1, position: 'keeper', age: 16,
    stats: { matches: 12, goals: 0, assists: 0, yellowCards: 1, redCards: 0 },
    attendance: 100, trainings: 12, status: 'in',
    developmentPoints: [
      { id: 1, title: 'Opbouwen met de voet', focus: 'build-up', score: 3.1, previousScore: 2.9, openedOn: isoFromToday(-14) },
    ],
  },
  {
    id: 2, name: 'Noah Bakker', initials: 'NB', number: 2, position: 'right-back', age: 16,
    stats: { matches: 11, goals: 1, assists: 3, yellowCards: 2, redCards: 0 },
    attendance: 92, trainings: 11, status: 'stalled',
    developmentPoints: [
      { id: 1, title: '1-tegen-1 verdedigen', focus: 'defending-1v1', score: 2.8, previousScore: 2.8, openedOn: isoFromToday(-35) },
      { id: 2, title: 'Lange diagonaal, zwakke voet', focus: 'switching-play', score: 3.4, previousScore: 2.8, openedOn: isoFromToday(-21) },
      { id: 3, title: 'Timing van de overlap', focus: 'overlap', score: 1.9, previousScore: null, openedOn: isoFromToday(-7) },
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
      { id: 1, title: 'Scannen voor balontvangst', focus: 'scanning', score: 2.4, previousScore: null, openedOn: isoFromToday(-3) },
    ],
  },
  {
    id: 9, name: 'Sem de Vries', initials: 'SV', number: 7, position: 'right-wing', age: 16,
    stats: { matches: 12, goals: 5, assists: 7, yellowCards: 1, redCards: 0 },
    attendance: 96, trainings: 12, status: 'in',
    developmentPoints: [
      { id: 1, title: 'Diepgang zoeken achter de verdediging', focus: 'runs-in-behind', score: 2.5, previousScore: 2.1, openedOn: isoFromToday(-21) },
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
      { id: 1, title: 'Afronden met links', focus: 'finishing', score: 2.6, previousScore: 2.2, openedOn: isoFromToday(-28) },
    ],
  },
]

// Exercises (the library). In the real app, the AI suggests exercises per player via the backend.
// "focus" matches the focus of a development point (constants/focus.js).
export const drills = [
  { id: 1, title: 'Opbouwen van achteruit', duration: 20, area: 'Halve veld', group: '10 spelers', focus: 'build-up' },
  { id: 2, title: '1-tegen-1 naar buiten dwingen', duration: 14, area: '20 × 15 m', group: 'Tweetallen', focus: 'defending-1v1' },
  { id: 3, title: 'Diagonale wissel 8-tegen-4', duration: 15, area: 'Halve veld', group: '12 spelers', focus: 'switching-play' },
  { id: 4, title: 'Overlappen op de flank', duration: 15, area: 'Halve veld', group: '8 spelers', focus: 'overlap' },
  { id: 5, title: 'Rondo met scanopdracht', duration: 12, area: '15 × 15 m', group: '6 spelers', focus: 'scanning' },
  { id: 6, title: 'Diepteloop en steekpass', duration: 15, area: 'Halve veld', group: '6–8 spelers', focus: 'runs-in-behind' },
  { id: 7, title: 'Afwerken met links', duration: 15, area: 'Strafschopgebied', group: '4–8 spelers', focus: 'finishing' },
  { id: 8, title: 'Pressing-schaduw 7-tegen-7', duration: 20, area: 'Halve veld', group: '12–16 spelers', focus: 'pressing' },
  { id: 9, title: 'Counterpressing in zes seconden', duration: 18, area: '45 × 35 m', group: '12 spelers', focus: 'counter-press' },
]