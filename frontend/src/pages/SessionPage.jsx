import { useParams } from 'react-router'
import FocusTags from '../components/FocusTags.jsx'
import { drills, sessions } from '../data/mockData.js'
import { getDrill, getCategories } from '../lib/drills.js'
import { addMinutes } from '../lib/dates.js'

// One training (read-only). The date and time are the page title (set in AppLayout).
export default function SessionPage() {
  const { sessionId } = useParams()
  const session = sessions.find((s) => s.id === Number(sessionId))

  if (!session) {
    return <p className="text-muted">Deze training bestaat niet.</p>
  }

  if (session.status === 'empty') {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted">{session.duration} min</p>
        <h2 className="text-2xl font-bold tracking-tight text-muted">Nog niet voorbereid</h2>
        <p className="text-muted">De trainer heeft deze training nog niet ingevuld.</p>
      </div>
    )
  }

  // Each block: its exercise, the duration the coach chose, and a start time right after the previous block
  let start = session.time
  const program = session.blocks
    .map((block) => ({ ...getDrill(block.drillId, drills), duration: block.duration }))
    .filter((block) => block.title)
    .map((block) => {
      const slot = { ...block, start }
      start = addMinutes(start, block.duration)
      return slot
    })

  return (
    <div className="flex flex-col gap-10 lg:w-2/3">
      {/* What */}
      <section className="flex flex-col gap-3">
        <p className="text-sm text-muted">
          {session.duration} min · {program.length} {program.length === 1 ? 'oefening' : 'oefeningen'}
        </p>
        <h2 className="text-2xl font-bold tracking-tight">{session.title}</h2>
        <FocusTags focuses={getCategories(session.blocks, drills)} />
      </section>

      {/* The programme: one card per block, in order */}
      <section className="flex flex-col gap-4">
        <h2 className="text-section-title">Programma</h2>
        <ol className="flex flex-col gap-3">
          {program.map((block) => (
            <li key={`${block.id}-${block.start}`} className="card flex items-start gap-6 p-card">
              <div className="w-16 shrink-0">
                <p className="font-bold tabular-nums">{block.start}</p>
                <p className="text-sm text-muted">{block.duration} min</p>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-bold">{block.title}</h3>
                <p className="text-sm text-muted">{block.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}