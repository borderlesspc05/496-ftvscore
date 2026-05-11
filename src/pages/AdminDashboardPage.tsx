import { Shield, Trophy, UserCog, Users } from 'lucide-react'
import { tournaments } from '../data/tournaments'
import { players } from '../data/players'

const mockOrganizers = [
  { id: 'o1', name: 'Arena FTV Ribeirão', email: 'contato@arenaftvrp.com.br', tournaments: 4 },
  { id: 'o2', name: 'Arena Praia Grande', email: 'eventos@apg.com.br', tournaments: 2 },
  { id: 'o3', name: 'CBFTV', email: 'oficial@cbftv.org.br', tournaments: 6 },
]

const mockUsers = [
  { id: 'u1', name: 'Lucas Monteiro', email: 'lucas.monteiro9996@gmail.com', role: 'admin' },
  { id: 'u2', name: 'Ana Paula', email: 'ana@example.com', role: 'organizer' },
  { id: 'u3', name: 'João Pedro', email: 'jp@example.com', role: 'user' },
  { id: 'u4', name: 'Maria Clara', email: 'mc@example.com', role: 'user' },
]

export function AdminDashboardPage() {
  const stats = [
    { label: 'Usuários totais', value: mockUsers.length, icon: Users },
    { label: 'Organizadores', value: mockOrganizers.length, icon: UserCog },
    { label: 'Atletas', value: players.length, icon: Shield },
    { label: 'Torneios', value: tournaments.length, icon: Trophy },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl tracking-wider">Admin Master</h1>
        <p className="text-sm text-sand-50/60">
          Visão geral da plataforma, organizadores e usuários.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 font-display text-xl tracking-wider">Organizadores</h2>
          <div className="overflow-hidden rounded-xl border border-line/10">
            <table className="w-full text-sm">
              <thead className="bg-navy-800 text-sand-50/60">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Nome</th>
                  <th className="px-4 py-2 text-left font-medium">E-mail</th>
                  <th className="px-4 py-2 text-right font-medium">Torneios</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/10">
                {mockOrganizers.map((o) => (
                  <tr key={o.id} className="hover:bg-navy-800/50">
                    <td className="px-4 py-2 font-medium">{o.name}</td>
                    <td className="px-4 py-2 text-sand-50/60">{o.email}</td>
                    <td className="px-4 py-2 text-right">{o.tournaments}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="mb-3 font-display text-xl tracking-wider">Usuários</h2>
          <div className="overflow-hidden rounded-xl border border-line/10">
            <table className="w-full text-sm">
              <thead className="bg-navy-800 text-sand-50/60">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Nome</th>
                  <th className="px-4 py-2 text-left font-medium">E-mail</th>
                  <th className="px-4 py-2 text-right font-medium">Papel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/10">
                {mockUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-navy-800/50">
                    <td className="px-4 py-2 font-medium">{u.name}</td>
                    <td className="px-4 py-2 text-sand-50/60">{u.email}</td>
                    <td className="px-4 py-2 text-right">
                      <span className="pill">{u.role}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
