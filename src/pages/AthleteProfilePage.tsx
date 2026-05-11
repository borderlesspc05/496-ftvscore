import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Trophy, Medal, Target } from 'lucide-react'
import { playersById, players } from '../data/players'

export function AthleteProfilePage() {
  const { id } = useParams<{ id: string }>()
  const p = id ? playersById[id] : undefined

  if (!p) {
    return (
      <div className="text-center py-20">
        <p className="text-sand-50/60">Atleta não encontrado.</p>
        <Link to="/atletas" className="mt-4 btn-ghost">
          Voltar
        </Link>
      </div>
    )
  }

  const ranking = [...players].sort((a, b) => b.ftvPoints - a.ftvPoints).findIndex((x) => x.id === p.id) + 1

  const stats = [
    { label: 'Pontos FTV', value: p.ftvPoints, icon: Target },
    { label: 'Ranking', value: `#${ranking}`, icon: Medal },
    { label: 'Troféus', value: p.trophies.length, icon: Trophy },
  ]

  return (
    <div className="space-y-8">
      <Link to="/atletas" className="inline-flex items-center gap-1.5 text-sm text-sand-50/60 hover:text-sand-50">
        <ArrowLeft className="h-4 w-4" /> Voltar para atletas
      </Link>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900 p-8">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <img
            src={p.photoUrl}
            alt={p.fullName}
            className="h-32 w-32 rounded-2xl bg-navy-700 object-cover ring-4 ring-brand-500/30"
          />
          <div className="flex-1">
            <div className="text-sm text-sand-50/40">#{p.number}</div>
            <h1 className="font-display text-4xl tracking-wider md:text-5xl">{p.fullName}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-sand-50/70">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {p.city} — {p.state}
              </span>
              <span className="pill">Lado: {p.side}</span>
              <span className="pill">Idade: {p.ageBracket}</span>
            </div>
            <div className="mt-3 text-sm text-brand-500">{p.ftvPoints} pontos FTV</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-500/15 text-brand-500">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs uppercase tracking-wider text-sand-50/50">{label}</div>
              <div className="font-display text-2xl tracking-wide">{value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="card">
          <h2 className="font-display text-xl tracking-wider">Carreira</h2>
          <p className="mt-2 text-sm text-sand-50/70">{p.career}</p>
          <div className="mt-4 border-t border-line/10 pt-3 text-sm">
            <div className="text-sand-50/50">Arena base</div>
            <div className="font-medium">{p.arena}</div>
          </div>
        </section>

        <section className="card">
          <h2 className="font-display text-xl tracking-wider">Histórico de troféus</h2>
          {p.trophies.length === 0 ? (
            <p className="mt-2 text-sm text-sand-50/50">Sem troféus registrados.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {p.trophies.map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm">
                  <Trophy className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
