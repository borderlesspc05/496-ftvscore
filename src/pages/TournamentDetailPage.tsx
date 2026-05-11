import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, Trophy, Users } from 'lucide-react'
import { tournamentsById } from '../data/tournaments'
import { StatusBadge } from '../components/StatusBadge'
import { Bracket } from '../components/Bracket'

export function TournamentDetailPage() {
  const { id } = useParams<{ id: string }>()
  const t = id ? tournamentsById[id] : undefined

  if (!t) {
    return (
      <div className="text-center py-20">
        <p className="text-sand-50/60">Torneio não encontrado.</p>
        <Link to="/torneios" className="mt-4 btn-ghost">
          Voltar
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <Link to="/torneios" className="inline-flex items-center gap-1.5 text-sm text-sand-50/60 hover:text-sand-50">
        <ArrowLeft className="h-4 w-4" /> Voltar para torneios
      </Link>

      <header
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${t.coverColor} p-8`}
      >
        <Trophy className="absolute right-6 bottom-6 h-32 w-32 text-white/10" />
        <div className="relative">
          <StatusBadge status={t.status} />
          <h1 className="mt-3 font-display text-4xl tracking-wider md:text-5xl">{t.name}</h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {t.city}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />{' '}
              {new Date(t.startDate).toLocaleDateString('pt-BR')} —{' '}
              {new Date(t.endDate).toLocaleDateString('pt-BR')}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" /> {t.pairsCount} duplas
            </span>
            <span className="flex items-center gap-1.5">
              <Trophy className="h-4 w-4" /> Premiação {t.prize}
            </span>
          </div>
          <div className="mt-1 text-sm text-white/60">Organização: {t.organizer}</div>
        </div>
      </header>

      <section>
        <div className="mb-2 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-wider">Chaveamento</h2>
            <p className="text-sm text-sand-50/60">
              Eliminação simples — clique no jogo para mais detalhes (em breve).
            </p>
          </div>
        </div>
        <div className="card overflow-hidden p-0">
          <Bracket matches={t.bracket} />
        </div>
      </section>
    </div>
  )
}
