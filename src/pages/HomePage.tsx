import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin, Trophy, Volleyball } from 'lucide-react'
import { tournaments } from '../data/tournaments'
import { players } from '../data/players'
import { StatusBadge } from '../components/StatusBadge'

export function HomePage() {
  const live = tournaments.find((t) => t.status === 'live')
  const upcoming = tournaments.filter((t) => t.status === 'upcoming').slice(0, 2)
  const topPlayers = [...players].sort((a, b) => b.ftvPoints - a.ftvPoints).slice(0, 5)

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-brand-500/40 p-10">
        <div className="relative z-10 max-w-2xl">
          <span className="pill mb-4">Beta</span>
          <h1 className="font-display text-5xl tracking-wider md:text-6xl">
            O lar do <span className="text-brand-500">futvôlei</span>.<br />
            Torneios, duplas e estatísticas.
          </h1>
          <p className="mt-4 text-sand-50/70">
            Acompanhe chaveamentos ao vivo, conheça os atletas e participe da próxima etapa do
            circuito.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/torneios" className="btn-primary">
              Ver torneios <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/atletas" className="btn-ghost">
              Conhecer atletas
            </Link>
          </div>
        </div>
        <Volleyball className="absolute -right-10 -bottom-10 h-72 w-72 text-white/5" />
      </section>

      {/* Live + upcoming */}
      <section>
        <SectionHeader
          title="Em destaque"
          subtitle="Torneios ao vivo e os próximos do calendário"
          link={{ to: '/torneios', label: 'Ver todos' }}
        />
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {[live, ...upcoming].filter(Boolean).map((t) => (
            <Link
              key={t!.id}
              to={`/torneios/${t!.id}`}
              className="group card transition-transform hover:-translate-y-0.5 hover:border-brand-500/40"
            >
              <div
                className={`mb-4 h-28 rounded-lg bg-gradient-to-br ${t!.coverColor} relative overflow-hidden`}
              >
                <Trophy className="absolute right-3 bottom-3 h-12 w-12 text-white/20" />
                <div className="absolute top-3 left-3">
                  <StatusBadge status={t!.status} />
                </div>
              </div>
              <h3 className="font-display text-xl tracking-wide">{t!.name}</h3>
              <div className="mt-2 space-y-1 text-sm text-sand-50/70">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {t!.city}
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />{' '}
                  {new Date(t!.startDate).toLocaleDateString('pt-BR')}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-sand-50/60">{t!.pairsCount} duplas</span>
                <span className="font-semibold text-brand-500">{t!.prize}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top atletas */}
      <section>
        <SectionHeader
          title="Top 5 do ranking FTV"
          subtitle="Atletas com maior pontuação no circuito"
          link={{ to: '/atletas', label: 'Ver todos' }}
        />
        <div className="mt-5 grid gap-3 md:grid-cols-5">
          {topPlayers.map((p, idx) => (
            <Link
              key={p.id}
              to={`/atletas/${p.id}`}
              className="card flex flex-col items-center gap-2 text-center transition-transform hover:-translate-y-0.5 hover:border-brand-500/40"
            >
              <div className="relative">
                <img
                  src={p.photoUrl}
                  alt={p.name}
                  className="h-20 w-20 rounded-full bg-navy-700 object-cover"
                />
                <span className="absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">
                  {idx + 1}
                </span>
              </div>
              <div className="font-display text-lg tracking-wide">{p.name}</div>
              <div className="text-xs text-sand-50/60">{p.city}</div>
              <div className="text-sm font-semibold text-brand-500">{p.ftvPoints} pts</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

function SectionHeader({
  title,
  subtitle,
  link,
}: {
  title: string
  subtitle?: string
  link?: { to: string; label: string }
}) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h2 className="font-display text-2xl tracking-wider">{title}</h2>
        {subtitle && <p className="text-sm text-sand-50/60">{subtitle}</p>}
      </div>
      {link && (
        <Link to={link.to} className="text-sm font-medium text-brand-500 hover:text-brand-400">
          {link.label} →
        </Link>
      )}
    </div>
  )
}
