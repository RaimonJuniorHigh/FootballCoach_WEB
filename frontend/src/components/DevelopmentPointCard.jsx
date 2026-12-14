import { weeksSince } from '../lib/dates.js'
import { formatScore, formatChange } from '../lib/numbers.js'

// Scale of a development score. Provisional: to confirm with the team.
const MAX_SCORE = 4

function openLabel(openedOn) {
  const weeks = weeksSince(openedOn)
  if (weeks === 0) return 'Open sinds deze week'
  return `Open ${weeks} ${weeks === 1 ? 'week' : 'weken'}`
}

// Compare with the previous reading
function getTrend(score, previousScore) {
  if (previousScore == null) return { label: 'Eerste meting', className: 'text-muted' }

  const change = score - previousScore
  if (Math.abs(change) < 0.05) return { label: 'Geen vooruitgang', className: 'text-danger' }

  return { label: formatChange(change), className: change > 0 ? 'text-brand' : 'text-danger' }
}

export default function DevelopmentPointCard({ title, score, previousScore, openedOn }) {
  const percent = Math.min(100, (score / MAX_SCORE) * 100)
  const trend = getTrend(score, previousScore)

  return (
    <article className="card flex h-full flex-col gap-3 p-card">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-bold tracking-tight">{title}</h3>
        <p className="font-bold text-brand">
          <span className="sr-only">Score </span>
          {formatScore(score)}
          <span className="sr-only"> van {MAX_SCORE}</span>
        </p>
      </div>

      {/* The bar only shows the score visually; the number above says it in words */}
      <div className="h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }} />
      </div>

      <div className="flex justify-between gap-4 text-sm">
        <span className="text-muted">{openLabel(openedOn)}</span>
        <span className={`font-semibold ${trend.className}`}>{trend.label}</span>
      </div>
    </article>
  )
}