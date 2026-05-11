import { NavLink, useNavigate } from 'react-router-dom'
import { Trophy, Users, LayoutDashboard, Shield, Moon, Sun, LogOut, ChevronDown } from 'lucide-react'
import { useRole } from '../context/RoleContext'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { Logo } from './Logo'
import type { Role } from '../types'

const roleLabel: Record<Role, string> = {
  user: 'Usuário',
  organizer: 'Organizador',
  admin: 'Admin master',
}

export function Header() {
  const { role, setRole } = useRole()
  const { theme, toggleTheme } = useTheme()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line/10 bg-navy-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <NavLink to="/inicio" className="flex items-center">
          <Logo />
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          <NavItem to="/inicio" icon={<Trophy className="h-4 w-4" />}>
            Início
          </NavItem>
          <NavItem to="/torneios" icon={<Trophy className="h-4 w-4" />}>
            Torneios
          </NavItem>
          <NavItem to="/atletas" icon={<Users className="h-4 w-4" />}>
            Atletas
          </NavItem>
          {role === 'organizer' && (
            <NavItem to="/organizador" icon={<LayoutDashboard className="h-4 w-4" />}>
              Painel
            </NavItem>
          )}
          {role === 'admin' && (
            <NavItem to="/admin" icon={<Shield className="h-4 w-4" />}>
              Admin
            </NavItem>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="grid h-9 w-9 place-items-center rounded-md border border-line/10 bg-navy-800 text-sand-50 hover:bg-navy-700 transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Role switcher — demo only */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            title="Visualizar como"
            className="hidden rounded-md border border-line/10 bg-navy-800 px-2.5 py-1.5 text-sm font-medium text-sand-50 focus:border-brand-500 focus:outline-none sm:block"
          >
            {(['user', 'organizer', 'admin'] as Role[]).map((r) => (
              <option key={r} value={r}>{roleLabel[r]}</option>
            ))}
          </select>

          {/* User menu */}
          {user && (
            <div className="flex items-center gap-2 rounded-md border border-line/10 bg-navy-800 px-3 py-1.5">
              <div className="hidden flex-col text-right sm:flex">
                <span className="text-xs font-semibold text-sand-50 leading-none">
                  {user.displayName.split(' ')[0]}
                </span>
                <span className="mt-0.5 text-[10px] text-sand-50/40">{roleLabel[user.role]}</span>
              </div>
              <ChevronDown className="h-3 w-3 text-sand-50/40 hidden sm:block" />
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sair"
                title="Sair"
                className="ml-1 text-sand-50/40 hover:text-red-400 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function NavItem({ to, icon, children }: {
  to: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <NavLink
      to={to}
      end={to === '/inicio'}
      className={({ isActive }) =>
        `flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
          isActive
            ? 'bg-navy-700 text-sand-50'
            : 'text-sand-50/70 hover:bg-navy-800 hover:text-sand-50'
        }`
      }
    >
      {icon}
      {children}
    </NavLink>
  )
}
