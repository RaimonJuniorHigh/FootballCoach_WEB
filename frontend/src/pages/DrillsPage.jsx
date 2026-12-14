import { useState } from 'react'
import DrillCard from '../components/DrillCard.jsx'
import DrillsTable from '../components/DrillsTable.jsx'
import SearchField from '../components/SearchField.jsx'
import { drills, players } from '../data/mockData.js'
import { focusLabels } from '../constants/focus.js'
import { getDrillsFor } from '../lib/drills.js'
import { matches } from '../lib/search.js'
import { useAuth } from '../auth/AuthContext.jsx'

// Oefeningen: suggestions for your own development points (cards), then the whole library (table). Read-only.
export default function DrillsPage() {
  const { user } = useAuth()
  const [query, setQuery] = useState('')

  const player = players.find((p) => p.id === user.playerId)
  const recommended = getDrillsFor(player?.developmentPoints ?? [], drills)

  // Search on title and focus, so "pressing" also finds the pressing exercises
  const visible = drills.filter(
    (d) => matches(d.title, query) || matches(focusLabels[d.focus] ?? '', query),
  )

  const total = drills.length
  const countText =
    visible.length === total
      ? `${total} ${total === 1 ? 'oefening' : 'oefeningen'}`
      : `${visible.length} van ${total} oefeningen`

  return (
    <div className="flex flex-col gap-10">
      {recommended.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-section-title">Aanbevolen voor jou</h2>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recommended.map((drill) => (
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
          <DrillsTable drills={visible} />
        ) : (
          <p className="text-muted">Geen oefeningen gevonden. Probeer een andere zoekterm.</p>
        )}
      </section>
    </div>
  )
}