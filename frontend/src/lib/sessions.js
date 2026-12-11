import { todayISO } from './dates.js'

// Upcoming slots from today onwards, soonest first, max. `limit`
export function getUpcoming(sessions, limit) {
  const today = todayISO()
  return sessions
    .filter((s) => s.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit)
}

// Past trainings, newest first
export function getPast(sessions) {
  const today = todayISO()
  return sessions
    .filter((s) => s.date < today)
    .sort((a, b) => b.date.localeCompare(a.date))
}