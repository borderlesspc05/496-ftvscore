import type { TournamentStatus } from '../types'

const config: Record<TournamentStatus, { label: string; classes: string }> = {
  upcoming: {
    label: 'Em breve',
    classes: 'bg-navy-900/60 text-sand-50 border border-line/10',
  },
  live: {
    label: 'AO VIVO',
    classes: 'bg-brand-500 text-white animate-pulse',
  },
  finished: {
    label: 'Encerrado',
    classes: 'bg-navy-900/60 text-sand-50/60 border border-line/10',
  },
}

export function StatusBadge({ status }: { status: TournamentStatus }) {
  const c = config[status]
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-widest ${c.classes}`}>
      {c.label}
    </span>
  )
}
