import NextSessionCard from '../components/NextSessionCard.jsx'
import StatTile from '../components/StatTile.jsx'
import DevelopmentPointCard from '../components/DevelopmentPointCard.jsx'
import DrillCard from '../components/DrillCard.jsx'
import TextLink from '../components/TextLink.jsx'
import { drills, players, sessions } from '../data/mockData.js'
import { getUpcoming } from '../lib/sessions.js'
import { getDrill, getCategories } from '../lib/drills.js'
import { useAuth } from '../auth/AuthContext.jsx'

// Vandaag: the player's own dashboard. Personal data, only visible to the player.
export default function TodayPage() {
  const { user } = useAuth()
  const player = players.find((p) => p.id === user.playerId)
  const [next] = getUpcoming(sessions, 1)
  const nextCategories = next ? getCategories(next.drillIds, drills) : []
  const points = player?.developmentPoints ?? []

  return (
    <div className="flex flex-col gap-10">
      {/* Top: next training and own figures */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Hero: two thirds on large screens */}
        <div className="lg:col-span-2">
          <NextSessionCard session={next} categories={nextCategories} />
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

      {/* Bottom: one row per development point, with the exercise that fits it */}
      <section className="flex flex-col gap-4">
        {/* Headings: two columns on large screens; on narrow screens the exercise follows its point */}
        <div className="grid gap-x-10 gap-y-2 lg:grid-cols-2">
          <h2 className="text-section-title">Jouw ontwikkelpunten</h2>
          <div className="hidden items-center justify-between gap-4 lg:flex">
            <h2 className="text-section-title">Oefen hiermee</h2>
            <TextLink to="/oefeningen">Alle oefeningen</TextLink>
          </div>
        </div>

        {points.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {points.map((point) => {
              const drill = getDrill(point.drillId, drills)

              return (
                <li key={point.id} className="grid gap-3 lg:grid-cols-2 lg:gap-x-10">
                  <DevelopmentPointCard {...point} />
                  {drill ? (
                    <DrillCard {...drill} />
                  ) : (
                    <p className="self-center text-sm text-muted">Nog geen oefening voor dit punt.</p>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="text-muted">Je hebt geen open ontwikkelpunten.</p>
        )}

        {/* On narrow screens the link sits below the list */}
        <div className="lg:hidden">
          <TextLink to="/oefeningen">Alle oefeningen</TextLink>
        </div>
      </section>
    </div>
  )
}