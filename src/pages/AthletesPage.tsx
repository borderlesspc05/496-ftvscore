import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Search } from 'lucide-react'
import { players } from '../data/players'

export function AthletesPage() {
  const [query, setQuery] = useState('')
  const list = players
    .filter((p) =>
      query
        ? `${p.fullName} ${p.city} ${p.state}`
            .toLowerCase()
            .includes(query.toLowerCase())
        : true,
    )
    .sort((a, b) => b.ftvPoints - a.ftvPoints)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-wider">Atletas</h1>
          <p className="text-sm text-sand-50/60">
            {players.length} jogadores cadastrados no circuito.
          </p>
        </div>
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sand-50/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome ou cidade..."
            className="w-72 rounded-md border border-line/10 bg-navy-800 py-2 pl-9 pr-3 text-sm placeholder:text-sand-50/30 focus:border-brand-500 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p) => (
          <Link
            key={p.id}
            to={`/atletas/${p.id}`}
            className="card flex items-center gap-4 transition-colors hover:border-brand-500/40"
          >
            <img
              src={p.photoUrl}
              alt={p.name}
              className="h-16 w-16 rounded-full bg-navy-700 object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs text-sand-50/40">#{p.number}</div>
              <div className="truncate font-display text-lg tracking-wide">{p.name}</div>
              <div className="text-xs text-sand-50/60">
                {p.city} — {p.state}
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-500">
                {p.ftvPoints} pts FTV
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
