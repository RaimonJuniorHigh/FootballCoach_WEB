import { Link, useParams } from 'react-router'
import Avatar from '../components/Avatar.jsx'
import StatTile from '../components/StatTile.jsx'
import { players } from '../data/mockData.js'
import { positions } from '../constants/positions.js'
import SelfBadge from '../components/SelfBadge.jsx'
import { useAuth } from '../auth/AuthContext.jsx'
import { ChevronRight } from 'lucide-react'

// A teammate's profile: public data only (no attendance or development points)
export default function PlayerPage() {
  const { user } = useAuth()
  const { playerId } = useParams()
  const player = players.find((p) => p.id === Number(playerId))

  if (!player) {
    return <p className="text-muted">Deze speler bestaat niet.</p>
  }

  const { stats } = player
  const isSelf = player.id === user.playerId

  return (
    <div className="flex flex-col gap-6">
      {/* Who: name and info stacked beside the avatar */}
      <section className="flex items-center gap-5">
        <Avatar initials={player.initials} size="lg" />
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight">{player.name}</h2>
            {isSelf && <SelfBadge />}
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
          {isSelf && (
            <Link
              to="/"
              className="mt-1 inline-flex items-center gap-0.5 self-start rounded-sm text-sm font-semibold text-brand hover:underline
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Bekijk je ontwikkeling
              <ChevronRight size={16} aria-hidden="true" className="-mr-1" />
            </Link>
          )}
        </div>
      </section>

      {/*
        Stats. Up to tablet: 2 columns (hero, then goals/assists beside it, cards below).
        Large screens: 3 columns (hero, then performance on top and cards below).
      */}
      <dl className="grid grid-cols-2 gap-4 xl:grid-cols-3">
        <StatTile value={stats.matches} label="Wedstrijden" size="lg" className="row-span-2" />
        <StatTile value={stats.goals} label="Doelpunten" />
        <StatTile value={stats.assists} label="Assists" />
        <StatTile value={stats.yellowCards} label="Gele kaarten" />
        <StatTile value={stats.redCards} label="Rode kaarten" />
      </dl>
    </div>
  )
}