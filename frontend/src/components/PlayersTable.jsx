import { Link, useNavigate } from 'react-router'
import Avatar from './Avatar.jsx'
import { positions } from '../constants/positions.js'
import SelfBadge from './SelfBadge.jsx'

// Teammates see only public data: number, name, position, age.
// currentPlayerId: the logged-in player, whose row is marked with "Jij"
export default function PlayersTable({ players, currentPlayerId }) {
  const navigate = useNavigate()

  return (
    <div className="card overflow-hidden">
      <table className="w-full table-fixed text-left">
        <thead className="text-sm text-muted">
          <tr>
            <th scope="col" className="w-16 px-card py-3 font-semibold">
              <span aria-hidden="true">#</span>
              <span className="sr-only">Rugnummer</span>
            </th>
            <th scope="col" className="px-card py-3 font-semibold">Speler</th>
            <th scope="col" className="w-1/4 px-card py-3 font-semibold">Positie</th>
            <th scope="col" className="w-1/4 px-card py-3 font-semibold">Leeftijd</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-divider border-t border-divider">
          {players.map((p) => {
            const isSelf = p.id === currentPlayerId

            return (
              <tr
                key={p.id}
                onClick={() => navigate(`/team/${p.id}`)}
                className={`cursor-pointer transition-colors hover:bg-row-hover ${isSelf ? 'bg-row-self' : ''}`}
              >
                <td className="px-card py-3 text-sm font-semibold text-muted tabular-nums">{p.number}</td>
                <td className="px-card py-3">
                  <div className="flex items-center gap-3">
                    <Avatar initials={p.initials} />
                    <Link
                      to={`/team/${p.id}`}
                      onClick={(event) => event.stopPropagation()}
                      className="rounded-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      {p.name}
                    </Link>
                    {isSelf && <SelfBadge />}
                  </div>
                </td>
                <td className="px-card py-3 text-sm text-muted">{positions[p.position]?.label}</td>
                <td className="px-card py-3 text-sm text-muted">{p.age} jaar</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}