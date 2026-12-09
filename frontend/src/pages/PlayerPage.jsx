import { useParams } from 'react-router'
import Avatar from '../components/Avatar.jsx'
import StatTile from '../components/StatTile.jsx'
import DevelopmentPointCard from '../components/DevelopmentPointCard.jsx'
import { players } from '../data/mockData.js'
import { positions } from '../constants/positions.js'

// One player's profile. The name is the page title (set in AppLayout).
export default function PlayerPage() {
  const { playerId } = useParams()
  const player = players.find((p) => p.id === Number(playerId))

  if (!player) {
    return <p className="text-muted">Deze speler bestaat niet.</p>
  }

  const points = player.developmentPoints

  return (
    <div className="flex max-w-content flex-col gap-6">
      {/* Who */}
      <div className="flex items-center gap-5">
        <Avatar initials={player.initials} size="lg" />
        <p className="text-lg text-muted">{positions[player.position]?.label}</p>
      </div>

      {/* Key figures */}
      <dl className="grid grid-cols-3 gap-4">
        <StatTile value={player.trainings} label="Trainingen" />
        <StatTile value={`${player.attendance}%`} label="Aanwezigheid" />
        <StatTile value={points.length} label="Open punten" />
      </dl>

      {/* Development points */}
      <section className="flex flex-col gap-4">
        <h2 className="text-section-title">Ontwikkelpunten</h2>
        {points.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <DevelopmentPointCard key={point.id} {...point} />
            ))}
          </ul>
        ) : (
          <p className="text-muted">Geen open ontwikkelpunten.</p>
        )}
      </section>
    </div>
  )
}