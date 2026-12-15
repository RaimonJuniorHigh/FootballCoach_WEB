import { Link } from 'react-router'
import { formatDate } from '../lib/dates.js'
import { focusLabels } from '../constants/focus.js'

// The first upcoming training slot, as the hero of Vandaag.
// Planned: day, time, focus and a link. Empty: day and time, "Nog niet voorbereid".
export default function NextSessionCard({ session, categories = [] }) {
  if (!session) {
    return (
      <article className="flex h-full flex-col gap-4 rounded-card bg-brand p-card text-on-brand">
        <p className="text-sm font-semibold text-accent">Volgende training</p>
        <p className="text-2xl font-bold tracking-tight">Er staan geen trainingen gepland.</p>
      </article>
    )
  }

  const isEmpty = session.status === 'empty'

  return (
    <article className="flex h-full flex-col gap-6 rounded-card bg-brand p-card text-on-brand">
      <p className="text-sm font-semibold text-accent">
        Volgende training · {formatDate(session.date, { day: 'numeric', month: 'long' })}
      </p>

      <p className="text-5xl leading-none font-extrabold tracking-tight lg:text-6xl">
        <span className="capitalize">{formatDate(session.date, { weekday: 'long' })}</span>
        <br />
        {session.time}
      </p>

      <p className="text-on-brand/75">
        {isEmpty
          ? 'Nog niet voorbereid'
          : [...categories.map((focus) => focusLabels[focus]), `${session.duration} min`].join(' · ')}
      </p>

      {!isEmpty && (
        <Link
          to={`/trainingen/${session.id}`}
          className="btn btn-accent btn-lg mt-auto self-start focus-visible:outline-focus-on-brand"
        >
          Training bekijken
        </Link>
      )}
    </article>
  )
}