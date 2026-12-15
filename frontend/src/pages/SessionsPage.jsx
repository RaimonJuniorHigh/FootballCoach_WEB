import SessionCard from '../components/SessionCard.jsx'
import PastSessionsTable from '../components/PastSessionsTable.jsx'
import { drills, sessions } from '../data/mockData.js'
import { getCategories } from '../lib/drills.js'
import { getUpcoming, getPast } from '../lib/sessions.js'
import { useNavigate } from 'react-router'

// How many upcoming trainings to show as cards (2 trainings per week)
const UPCOMING_LIMIT = 2

export default function SessionsPage() {
  const navigate = useNavigate()
  // Each training gets the categories of its exercises
  const withCategories = (s) => ({ ...s, categories: getCategories(s.blocks, drills) })

  const upcoming = getUpcoming(sessions, UPCOMING_LIMIT).map(withCategories)
  const past = getPast(sessions).map(withCategories)

  function openSession(id) {
    navigate(`/trainingen/${id}`)
  }

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <h2 className="text-section-title">Komende trainingen</h2>

        {upcoming.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {upcoming.map((s) => (
              <SessionCard
                key={s.id}
                {...s}
                onOpen={() => openSession(s.id)}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted">Er staan geen trainingen gepland.</p>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-section-title">Afgelopen trainingen</h2>

        {past.length > 0 ? (
          <PastSessionsTable sessions={past} onOpen={openSession} />
        ) : (
          <p className="text-muted">Er zijn nog geen afgelopen trainingen.</p>
        )}
      </section>
    </div>
  )
}