import { Link } from 'react-router-dom'
import { Calendar, MapPin, Plus, Trophy, Users } from 'lucide-react'
import { tournaments } from '../data/tournaments'
import { StatusBadge } from '../components/StatusBadge'

export function OrganizerDashboardPage() {
  // Pretend the current organizer manages all of these
  const mine = tournaments
  const stats = [
    { label: 'Torneios ativos', value: mine.filter((t) => t.status === 'live').length },
    { label: 'Próximos', value: mine.filter((t) => t.status === 'upcoming').length },
    {
      label: 'Total de duplas',
      value: mine.reduce((sum, t) => sum + t.pairsCount, 0),
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-wider">Painel do Organizador</h1>
          <p className="text-sm text-sand-50/60">
            Gerencie seus torneios, lance resultados e edite chaveamentos.
          </p>
        </div>
        <button className="btn-primary">
          <Plus className="h-4 w-4" /> Novo torneio
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <div className="text-xs uppercase tracking-wider text-sand-50/50">
              {s.label}
            </div>
            <div className="mt-1 font-display text-3xl tracking-wide">{s.value}</div>
          </div>
        ))}
      </div>

      <section>
        <h2 className="font-display text-2xl tracking-wider">Meus torneios</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-line/10">
          <table className="w-full text-sm">
            <thead className="bg-navy-800 text-sand-50/60">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Torneio</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Cidade</th>
                <th className="px-4 py-3 text-left font-medium">Data</th>
                <th className="px-4 py-3 text-left font-medium">Duplas</th>
                <th className="px-4 py-3 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {mine.map((t) => (
                <tr key={t.id} className="hover:bg-navy-800/50">
                  <td className="px-4 py-3">
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-sand-50/50">{t.organizer}</div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-sand-50/40" /> {t.city}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-sand-50/40" />{' '}
                      {new Date(t.startDate).toLocaleDateString('pt-BR')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-sand-50/40" /> {t.pairsCount}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/torneios/${t.id}`}
                      className="inline-flex items-center gap-1 rounded-md bg-navy-700 px-2.5 py-1 text-xs font-medium hover:bg-navy-600"
                    >
                      <Trophy className="h-3 w-3" /> Abrir chave
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
