import { useParams } from 'react-router'
import Avatar from '../components/Avatar.jsx'
import StatTile from '../components/StatTile.jsx'
import { players } from '../data/mockData.js'
import { positions } from '../constants/positions.js'

// A teammate's profile: public data only (no attendance or development points)
export default function PlayerPage() {
  const { playerId } = useParams()
  const player = players.find((p) => p.id === Number(playerId))

  if (!player) {
    return <p className="text-muted">Deze speler bestaat niet.</p>
  }

  const { stats } = player

    return (
    <div className="flex max-w-content flex-col gap-6">
      {/* Who */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-5">
          <Avatar initials={player.initials} size="lg" />
          <h2 className="text-2xl font-bold tracking-tight">{player.name}</h2>
        </div>
        <p className="flex items-center gap-2 text-muted">
          <span>
            <span className="sr-only">Rugnummer </span>#{player.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{positions[player.position]?.label}</span>
          <span aria-hidden="true">·</span>
          <span>{player.age} jaar</span>
        </p>
      </section>

      {/* Stats: hero (matches) with goals and assists stacked beside it, cards below */}
      <dl className="grid grid-cols-2 gap-4">
        <StatTile value={stats.matches} label="Wedstrijden" size="lg" className="row-span-2" />
        <StatTile value={stats.goals} label="Doelpunten" />
        <StatTile value={stats.assists} label="Assists" />
        <StatTile value={stats.yellowCards} label="Gele kaarten" />
        <StatTile value={stats.redCards} label="Rode kaarten" />
      </dl>
    </div>
  )
}