import { Outlet } from 'react-router-dom'
import { Header } from './Header'

export function Layout() {
  return (
    <div className="min-h-full">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-7xl px-6 py-10 text-center text-xs text-sand-50/40">
        © {new Date().getFullYear()} FTV SCORE — protótipo de interface
      </footer>
    </div>
  )
}
