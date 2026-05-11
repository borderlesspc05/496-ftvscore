import { Link } from 'react-router-dom'
import { Calendar, MapPin, Trophy, Users } from 'lucide-react'
import { useState } from 'react'
import { tournaments } from '../data/tournaments'
import { StatusBadge } from '../components/StatusBadge'
import type { TournamentStatus } from '../types'

const filters: { id: 'all' | TournamentStatus; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'live', label: 'Ao vivo' },
  { id: 'upcoming', label: 'Em breve' },
  { id: 'finished', label: 'Encerrados' },
]

export function TournamentsPage() {
  const [filter, setFilter] = useState<'all' | TournamentStatus>('all')
  const list = tournaments.filter((t) => filter === 'all' || t.status === filter)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-wider">Torneios</h1>
          <p className="text-sm text-sand-50/60">
            Acompanhe os campeonatos do circuito 496.
          </p>
        </div>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                filter === f.id
                  ? 'bg-brand-500 text-white'
                  : 'bg-navy-800 text-sand-50/70 hover:bg-navy-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <Link
            key={t.id}
            to={`/torneios/${t.id}`}
            className="group card transition-transform hover:-translate-y-0.5 hover:border-brand-500/40"
          >
            <div
              className={`mb-4 h-32 rounded-lg bg-gradient-to-br ${t.coverColor} relative overflow-hidden`}
            >
              <Trophy className="absolute right-4 bottom-4 h-14 w-14 text-white/20" />
              <div className="absolute top-3 left-3">
                <StatusBadge status={t.status} />
              </div>
            </div>
            <h3 className="font-display text-xl tracking-wide">{t.name}</h3>
            <div className="mt-2 space-y-1 text-sm text-sand-50/70">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {t.city}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />{' '}
                {new Date(t.startDate).toLocaleDateString('pt-BR')} —{' '}
                {new Date(t.endDate).toLocaleDateString('pt-BR')}
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" /> {t.pairsCount} duplas
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line/10 pt-3 text-xs">
              <span className="text-sand-50/60">{t.organizer}</span>
              <span className="font-semibold text-brand-500">{t.prize}</span>
            </div>
          </Link>
        ))}
        {list.length === 0 && (
          <div className="md:col-span-3 rounded-xl border border-dashed border-line/20 p-10 text-center text-sand-50/50">
            Nenhum torneio nessa categoria.
          </div>
        )}
      </div>
    </div>
  )
}
