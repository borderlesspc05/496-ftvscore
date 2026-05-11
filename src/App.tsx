import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { HomePage } from './pages/HomePage'
import { TournamentsPage } from './pages/TournamentsPage'
import { TournamentDetailPage } from './pages/TournamentDetailPage'
import { AthletesPage } from './pages/AthletesPage'
import { AthleteProfilePage } from './pages/AthleteProfilePage'
import { OrganizerDashboardPage } from './pages/OrganizerDashboardPage'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { useAuth } from './context/AuthContext'
import { useRole } from './context/RoleContext'
import type { Role } from './types'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

function RequireGuest({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (user) return <Navigate to="/inicio" replace />
  return <>{children}</>
}

function RequireRole({ allowed, children }: { allowed: Role[]; children: React.ReactNode }) {
  const { role } = useRole()
  if (!allowed.includes(role)) return <Navigate to="/inicio" replace />
  return <>{children}</>
}

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-900">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-700 border-t-brand-500" />
        <span className="text-sm text-sand-50/40">Carregando...</span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Public — guest only */}
      <Route path="/" element={<RequireGuest><LandingPage /></RequireGuest>} />
      <Route path="/login" element={<RequireGuest><LoginPage /></RequireGuest>} />
      <Route path="/cadastro" element={<RequireGuest><RegisterPage /></RequireGuest>} />

      {/* Protected — authenticated */}
      <Route element={<RequireAuth><Layout /></RequireAuth>}>
        <Route path="/inicio" element={<HomePage />} />
        <Route path="/torneios" element={<TournamentsPage />} />
        <Route path="/torneios/:id" element={<TournamentDetailPage />} />
        <Route path="/atletas" element={<AthletesPage />} />
        <Route path="/atletas/:id" element={<AthleteProfilePage />} />
        <Route
          path="/organizador"
          element={
            <RequireRole allowed={['organizer', 'admin']}>
              <OrganizerDashboardPage />
            </RequireRole>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireRole allowed={['admin']}>
              <AdminDashboardPage />
            </RequireRole>
          }
        />
        <Route path="*" element={<Navigate to="/inicio" replace />} />
      </Route>
    </Routes>
  )
}
