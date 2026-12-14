import { useEffect, useState } from 'react'
import PlayersTable from '../components/PlayersTable.jsx'
import SearchField from '../components/SearchField.jsx'
import FilterChips from '../components/FilterChips.jsx'
import { positions, lines } from '../constants/positions.js'
import { matches } from '../lib/search.js'
import { useAuth } from '../auth/AuthContext.jsx'
import { api } from '../lib/api.js'

export default function TeamPage() {
  const { user } = useAuth()
  const [players, setPlayers] = useState(null)
  const [query, setQuery] = useState('')
  const [line, setLine] = useState('all')

  useEffect(() => {
    let active = true

    api('/players')
      .then((data) => {
        if (active) setPlayers(data)
      })
      .catch(() => {
        if (active) setPlayers(false)
      })

    return () => {
      active = false
    }
  }, [])

  if (players === null) {
    return <p className="text-muted">Laden…</p>
  }

  if (players === false) {
    return <p className="text-muted">Het team kon niet geladen worden.</p>
  }

  // Apply both filters: the position line and the search text
  const visible = players.filter(
    (p) => (line === 'all' || positions[p.position]?.line === line) && matches(p.name, query),
  )

  const total = players.length
  const countText =
    visible.length === total
      ? `${total} ${total === 1 ? 'speler' : 'spelers'}`
      : `${visible.length} van ${total} spelers`

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FilterChips options={lines} value={line} onChange={setLine} label="Filter op positie" />
        <SearchField value={query} onChange={setQuery} placeholder="Spelers zoeken" label="Spelers zoeken" />
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        {countText}
      </p>

      {visible.length > 0 ? (
        <PlayersTable players={visible} currentPlayerId={user.playerId} />
      ) : (
        <p className="text-muted">Geen spelers gevonden. Probeer een andere zoekterm of positie.</p>
      )}
    </div>
  )
}