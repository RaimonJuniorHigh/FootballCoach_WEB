import NextSessionCard from '../components/NextSessionCard.jsx'
import StatTile from '../components/StatTile.jsx'
import { players, sessions } from '../data/mockData.js'
import { getUpcoming } from '../lib/sessions.js'
import { useAuth } from '../auth/AuthContext.jsx'

// Vandaag: the player's own dashboard. Personal data, only visible to the player.
export default function TodayPage() {
  const { user } = useAuth()
  const player = players.find((p) => p.id === user.playerId)
  const [next] = getUpcoming(sessions, 1)

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Hero: two thirds on large screens */}
      <div className="lg:col-span-2">
        <NextSessionCard session={next} />
      </div>

      {/* Own figures: a row of three on narrow screens, stacked beside the hero on large ones */}
      {player && (
        <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          <StatTile value={`${player.attendance}%`} label="Aanwezigheid" />
          <StatTile value={player.trainings} label="Trainingen" />
          <StatTile value={player.developmentPoints.length} label="Open punten" />
        </dl>
      )}
    </div>
  )
}