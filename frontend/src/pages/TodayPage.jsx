import NextSessionCard from '../components/NextSessionCard.jsx'
import StatTile from '../components/StatTile.jsx'
import DevelopmentPointCard from '../components/DevelopmentPointCard.jsx'
import { players, sessions } from '../data/mockData.js'
import { getUpcoming } from '../lib/sessions.js'
import { useAuth } from '../auth/AuthContext.jsx'

// Vandaag: the player's own dashboard. Personal data, only visible to the player.
export default function TodayPage() {
  const { user } = useAuth()
  const player = players.find((p) => p.id === user.playerId)
  const [next] = getUpcoming(sessions, 1)
  const points = player?.developmentPoints ?? []

  return (
    <div className="flex flex-col gap-10">
      {/* Top: next training and own figures */}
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
            <StatTile value={points.length} label="Open punten" />
          </dl>
        )}
      </div>

      {/* Bottom: development points (left); exercises come on the right in the next step */}
      <div className="grid gap-10 lg:grid-cols-2">
        <section className="flex flex-col gap-4">
          <h2 className="text-section-title">Jouw ontwikkelpunten</h2>
          {points.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {points.map((point) => (
                <DevelopmentPointCard key={point.id} {...point} />
              ))}
            </ul>
          ) : (
            <p className="text-muted">Je hebt geen open ontwikkelpunten.</p>
          )}
        </section>
      </div>
    </div>
  )
}