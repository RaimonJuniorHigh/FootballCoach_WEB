import { useState } from 'react'
import DrillCard from '../components/DrillCard.jsx'
import SearchField from '../components/SearchField.jsx'
import { drills, players } from '../data/mockData.js'
import { focusLabels } from '../constants/focus.js'
import { getAssignedDrills } from '../lib/drills.js'
import { matches } from '../lib/search.js'
import { useAuth } from '../auth/AuthContext.jsx'

// Oefeningen: your individual training (cards), then the whole library (table). Read-only.
export default function DrillsPage() {
  const { user } = useAuth()
  const [query, setQuery] = useState('')

  const player = players.find((p) => p.id === user.playerId)
  const assigned = getAssignedDrills(player?.developmentPoints ?? [], drills)

  // Search on title, explanation and category
  const visible = drills.filter(
    (d) =>
      matches(d.title, query) ||
      matches(d.description, query) ||
      matches(focusLabels[d.focus] ?? '', query),
  )

  const total = drills.length
  const countText =
    visible.length === total
      ? `${total} ${total === 1 ? 'oefening' : 'oefeningen'}`
      : `${visible.length} van ${total} oefeningen`

  return (
    <div className="flex flex-col gap-10">
      {assigned.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-section-title">Jouw individuele training</h2>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {assigned.map((drill) => (
              <li key={drill.id}>
                <DrillCard {...drill} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-4">
        {/* Heading left, search right */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-section-title">Alle oefeningen</h2>
          <SearchField value={query} onChange={setQuery} placeholder="Oefeningen zoeken" label="Oefeningen zoeken" />
        </div>

        <p className="text-sm text-muted" aria-live="polite">
          {countText}
        </p>

        {visible.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((drill) => (
              <li key={drill.id}>
                <DrillCard {...drill} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Geen oefeningen gevonden. Probeer een andere zoekterm.</p>
        )}
      </section>
    </div>
  )
}