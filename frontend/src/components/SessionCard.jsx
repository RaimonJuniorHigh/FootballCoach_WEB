import { CalendarDays, Clock } from 'lucide-react'
import FocusTags from './FocusTags.jsx'
import { formatDate } from '../lib/dates.js'

// An upcoming training slot: planned (filled in by the coach) or empty (not filled in yet).
// categories: the focus categories of its exercises (worked out by the page)
export default function SessionCard({ title, date, time, duration, status, categories = [], onOpen }) {
  const isEmpty = status === 'empty'

  return (
    <article className={`card flex flex-col gap-4 p-card ${isEmpty ? '' : 'transition-shadow hover:shadow-md'}`}>
      {/* What */}
      <h3 className={`text-lg font-bold tracking-tight ${isEmpty ? 'text-muted' : 'text-ink'}`}>
        {isEmpty ? 'Nog niet voorbereid' : title}
      </h3>

      {/* When: always directly under the title, so it lines up across cards */}
      <div className="flex flex-wrap gap-4 text-sm text-muted">
        <span className="flex items-center gap-1.5">
          <CalendarDays size={16} />
          {formatDate(date)} · {time}
        </span>
        {!isEmpty && (
          <span className="flex items-center gap-1.5">
            <Clock size={16} />
            {duration} min
          </span>
        )}
      </div>

      {/* About what: the categories of its exercises */}
      {categories.length > 0 && <FocusTags focuses={categories} />}

      {/* Action: an empty slot has nothing to view yet */}
      {!isEmpty && (
        <button onClick={onOpen} className="btn btn-secondary mt-auto self-start">
          Training bekijken
        </button>
      )}
    </article>
  )
}