import { CalendarDays, Clock, Users } from 'lucide-react'
import { formatDate } from '../lib/dates.js'

// An upcoming training. Players only see planned trainings, so no status badge is needed.
export default function SessionCard({ title, focus, date, duration, players, onOpen }) {
  return (
    <article className="card flex flex-col gap-4 p-card transition-shadow hover:shadow-md">
      {/* What */}
      <h3 className="text-lg font-bold tracking-tight text-ink">{title}</h3>

      {/* When */}
      <div className="flex flex-wrap gap-4 text-sm text-muted">
        <span className="flex items-center gap-1.5"><CalendarDays size={16} />{formatDate(date)}</span>
        {duration != null && (
          <span className="flex items-center gap-1.5"><Clock size={16} />{duration} min</span>
        )}
        {players != null && (
          <span className="flex items-center gap-1.5"><Users size={16} />{players} spelers</span>
        )}
      </div>

      {/* About what */}
      {focus && (
        <span className="pill self-start bg-line font-medium text-body">
          {focus}
        </span>
      )}

      {/* Action */}
      <button onClick={onOpen} className="btn btn-secondary mt-auto self-start">
        Training bekijken
      </button>
    </article>
  )
}