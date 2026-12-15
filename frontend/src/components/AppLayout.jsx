import { useState } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router'
import Sidebar, { navItems } from './Sidebar.jsx'
import Header from './Header.jsx'
import Greeting from './Greeting.jsx'
import TodayDateTime from './TodayDateTime.jsx'
import { useAuth } from '../auth/AuthContext.jsx'
import { sessions } from '../data/mockData.js'
import { formatLongDate } from '../lib/dates.js'

// Pages that are not in the nav, with their header title
const otherPages = [
  { id: 'account', path: '/account', label: 'Account' },
  { id: 'account-assistant', path: '/account/assistent', label: 'Wat de assistent kan zien' },
]

// The app shell: sidebar + header + the current page (Outlet)
export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()
  const playerMatch = useMatch('/team/:playerId')
  const sessionMatch = useMatch('/trainingen/:sessionId')

  // Which page are we on? Read it from the URL.
  const current = [...navItems, ...otherPages].find((page) => page.path === location.pathname) ?? {
    id: 'not-found',
    label: 'Pagina niet gevonden',
  }

  const active = current.id

  // Some pages show something else than their nav label as title
  let title = current.label
  if (active === 'today') title = <Greeting />
  if (active === 'squad') title = user.team
  if (playerMatch) title = 'Spelerprofiel'
  if (sessionMatch) {
    const session = sessions.find((s) => s.id === Number(sessionMatch.params.sessionId))
    title = session ? `${formatLongDate(session.date)} · ${session.time}` : 'Training niet gevonden'
  }

  // Detail pages get a link back to their parent page
  let back = null
  if (playerMatch) back = { to: '/team', label: 'Team' }
  if (sessionMatch) back = { to: '/trainingen', label: 'Trainingssessies' }

  return (
    <div className="flex h-screen">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={title} back={back} onOpenMenu={() => setMobileOpen(true)}>
          {active === 'today' && <TodayDateTime />}
        </Header>

        <main className="flex-1 overflow-y-auto px-page pt-1 pb-page">
          <div className="max-w-wide">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}