import { Routes, Route } from 'react-router'
import AppLayout from './components/AppLayout.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import LoginPage from './pages/LoginPage.jsx'
import LogoutPage from './pages/LogoutPage.jsx'
import AccountPage from './pages/AccountPage.jsx'
import SessionsPage from './pages/SessionsPage.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import PlayerPage from './pages/PlayerPage.jsx'
import TodayPage from './pages/TodayPage.jsx'
import DrillsPage from './pages/DrillsPage.jsx'
import SessionPage from './pages/SessionPage.jsx'

export default function App() {
  return (
    <Routes>
      {/* Full-screen pages, without sidebar and header */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/logout" element={<LogoutPage />} />

      {/* Protected: only when logged in */}
      <Route element={<RequireAuth />}>
        {/* Pages inside the app shell (sidebar + header) */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<TodayPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:playerId" element={<PlayerPage />} />
          <Route path="/trainingen" element={<SessionsPage />} />
          <Route path="/trainingen/:sessionId" element={<SessionPage />} />
          <Route path="/oefeningen" element={<DrillsPage />} />

          <Route path="/account" element={<AccountPage />} />
          <Route path="/account/assistent" element={<PlaceholderPage label="Wat de assistent kan zien" />} />

          <Route path="*" element={<p className="text-muted">Deze pagina bestaat niet.</p>} />
        </Route>
      </Route>
    </Routes>
  )
}