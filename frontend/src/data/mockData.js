import { isoFromToday } from '../lib/dates.js'

// Fake data, until the backend is ready.
// Later these values will come from an API instead of this file.

// The club: known before login (login page, sidebar)
export const club = {
  name: 'sv Budel',
  initials: 'SB',
}

// Mock account until the backend has a login endpoint.
// Log in with: speler@svbudel.nl / fontys
// The web app is for players only; coaches use the native app.
export const mockUsers = [
  {
    id: 1,
    email: 'speler@svbudel.nl',
    password: 'fontys',
    name: 'Sem de Vries',
    initials: 'SV',
    team: 'JO17-1',
    notifications: false,
    language: 'nl',
  },
]

// Trainings. "date" is ISO ('YYYY-MM-DD'), relative to today so the mock data never goes stale.
// "status": planned | draft | ai | empty (upcoming) or done (past). Players only see planned and done.
export const sessions = [
  // Upcoming
  { id: 1, title: 'Passen onder druk', focus: 'Passing', date: isoFromToday(2), duration: 75, players: 16, status: 'planned' },
  { id: 2, title: null, focus: null, date: isoFromToday(5), duration: 90, players: null, status: 'empty' },
  { id: 3, title: 'Afronden in de zestien', focus: 'Afronden', date: isoFromToday(9), duration: 60, players: 14, status: 'draft' },

  // Past
  { id: 4, title: 'Positiespel 4-tegen-2', focus: 'Positiespel', date: isoFromToday(-2), duration: 75, players: 15, status: 'done' },
  { id: 5, title: 'Kopduels en standaardsituaties', focus: 'Standaardsituaties', date: isoFromToday(-5), duration: 60, players: 13, status: 'done' },
  { id: 6, title: 'Pressing als team', focus: 'Pressing', date: isoFromToday(-9), duration: 90, players: 16, status: 'done' },
]

// Players. "status" is provisional: its meaning is still to be decided with the team.
// "trainings" = trainings attended this season.
// "developmentPoints" = open points: score (scale 1–4), previousScore (null = first reading),
// openedOn (ISO, relative to today so it never goes stale).
export const players = [
  {
    id: 1, name: 'Daan Verhoeven', initials: 'DV', position: 'keeper', attendance: 100, trainings: 12, status: 'in',
    developmentPoints: [
      { id: 1, title: 'Opbouwen met de voet', score: 3.1, previousScore: 2.9, openedOn: isoFromToday(-14) },
    ],
  },
  {
    id: 2, name: 'Noah Bakker', initials: 'NB', position: 'right-back', attendance: 92, trainings: 11, status: 'stalled',
    developmentPoints: [
      { id: 1, title: '1-tegen-1 verdedigen', score: 2.8, previousScore: 2.8, openedOn: isoFromToday(-35) },
      { id: 2, title: 'Lange diagonaal, zwakke voet', score: 3.4, previousScore: 2.8, openedOn: isoFromToday(-21) },
      { id: 3, title: 'Timing van de overlap', score: 1.9, previousScore: null, openedOn: isoFromToday(-7) },
    ],
  },
  { id: 3, name: 'Thijs Peeters', initials: 'TP', position: 'centre-back', attendance: 75, trainings: 9, status: 'out', developmentPoints: [] },
  { id: 4, name: 'Ruben Geurts', initials: 'RG', position: 'centre-back', attendance: 96, trainings: 12, status: 'in', developmentPoints: [] },
  {
    id: 5, name: 'Jesse Daniëls', initials: 'JD', position: 'midfielder', attendance: 88, trainings: 10, status: 'review',
    developmentPoints: [
      { id: 1, title: 'Scannen voor balontvangst', score: 2.4, previousScore: null, openedOn: isoFromToday(-3) },
    ],
  },
  { id: 6, name: 'Bram Maas', initials: 'BM', position: 'midfielder', attendance: 100, trainings: 12, status: 'in', developmentPoints: [] },
  { id: 7, name: 'Mees Koolen', initials: 'MK', position: 'left-wing', attendance: 92, trainings: 11, status: 'in', developmentPoints: [] },
  {
    id: 8, name: 'Luuk Bekkers', initials: 'LB', position: 'striker', attendance: 96, trainings: 12, status: 'in',
    developmentPoints: [
      { id: 1, title: 'Afronden met links', score: 2.6, previousScore: 2.2, openedOn: isoFromToday(-28) },
    ],
  },
]