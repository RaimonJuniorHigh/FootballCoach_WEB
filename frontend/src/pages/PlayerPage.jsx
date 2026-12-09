import { useParams } from 'react-router'
import Avatar from '../components/Avatar.jsx'
import { players } from '../data/mockData.js'
import { positions } from '../constants/positions.js'

// A teammate's profile: name (page title) and position only.
// Personal data (attendance, development points) is only for the player's own dashboard.
export default function PlayerPage() {
  const { playerId } = useParams()
  const player = players.find((p) => p.id === Number(playerId))

  if (!player) {
    return <p className="text-muted">Deze speler bestaat niet.</p>
  }

  return (
    <div className="flex items-center gap-5">
      <Avatar initials={player.initials} size="lg" />
      <p className="text-lg text-muted">{positions[player.position]?.label}</p>
    </div>
  )
}