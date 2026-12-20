// Dates are stored as 'YYYY-MM-DD' (ISO): as plain text, they sort and compare correctly.

// A Date -> 'YYYY-MM-DD' in local time (not UTC)
function toISO(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// Today as 'YYYY-MM-DD'
export function todayISO() {
  return toISO(new Date())
}

// A date relative to today, e.g. isoFromToday(3) = in three days (for mock data)
export function isoFromToday(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toISO(date)
}

// '2026-11-21' -> Dutch display text, e.g. 'za 21 nov'
export function formatDate(iso, options = { weekday: 'short', day: 'numeric', month: 'short' }) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('nl-NL', options)
}

// Whole weeks between an ISO date and today, e.g. 35 days ago -> 5
export function weeksSince(iso) {
  const days = Math.round((new Date(todayISO()) - new Date(iso)) / 86_400_000)
  return Math.floor(days / 7)
}

// '19:00' + 15 -> '19:15' (times as 'HH:MM', within one day)
export function addMinutes(time, minutes) {
  const [hours, mins] = time.split(':').map(Number)
  const total = hours * 60 + mins + minutes
  const hh = String(Math.floor(total / 60) % 24).padStart(2, '0')
  const mm = String(total % 60).padStart(2, '0')
  return `${hh}:${mm}`
}

// '2026-12-16' -> 'Woensdag 16 december' (for titles: capital letter first)
export function formatLongDate(iso) {
  const text = formatDate(iso, { weekday: 'long', day: 'numeric', month: 'long' })
  return text.charAt(0).toUpperCase() + text.slice(1)
}