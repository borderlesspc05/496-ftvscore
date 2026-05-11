import type { Match, Pair } from '../types'

interface BracketProps {
  matches: Match[]
}

const ROUND_LABELS = ['Quartas', 'Semi', 'Final']

/** Visual single-elimination bracket. Renders rounds left-to-right. */
export function Bracket({ matches }: BracketProps) {
  const rounds = groupByRound(matches)
  const champion = findChampion(matches)

  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-max items-stretch gap-8 p-6">
        {rounds.map((roundMatches, idx) => (
          <Round
            key={idx}
            label={ROUND_LABELS[idx] ?? `Rodada ${idx + 1}`}
            matches={roundMatches}
            roundIndex={idx}
            totalRounds={rounds.length}
          />
        ))}
        <div className="flex flex-col justify-center">
          <div className="text-[10px] uppercase tracking-[0.25em] text-sand-50/50 mb-3">
            Campeão
          </div>
          <div className="rounded-xl border-2 border-brand-500 bg-brand-500/10 p-4 text-center">
            <div className="text-3xl">🏆</div>
            <div className="mt-1 font-display text-lg tracking-wide">
              {champion ? champion.name : 'A definir'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Round({
  label,
  matches,
  roundIndex,
  totalRounds,
}: {
  label: string
  matches: Match[]
  roundIndex: number
  totalRounds: number
}) {
  // Spacing grows exponentially per round so the bracket lines feel right
  const spacing = roundIndex === 0 ? 12 : 12 * 2 ** roundIndex
  return (
    <div className="flex flex-col">
      <div className="mb-3 text-[10px] uppercase tracking-[0.25em] text-sand-50/50">
        {label}
      </div>
      <div
        className="flex flex-1 flex-col justify-around"
        style={{ gap: `${spacing}px`, paddingTop: roundIndex === 0 ? 0 : `${spacing / 2}px`, paddingBottom: roundIndex === 0 ? 0 : `${spacing / 2}px` }}
      >
        {matches.map((m) => (
          <MatchCard
            key={m.id}
            match={m}
            isFinal={roundIndex === totalRounds - 1}
          />
        ))}
      </div>
    </div>
  )
}

function MatchCard({ match, isFinal }: { match: Match; isFinal: boolean }) {
  return (
    <div
      className={`relative w-56 rounded-md bg-navy-800 ring-1 ring-line/10 ${
        isFinal ? 'ring-brand-500/40' : ''
      }`}
    >
      <PairRow
        pair={match.pairA}
        score={match.scoreA}
        isWinner={match.winnerId !== undefined && match.winnerId === match.pairA?.id}
      />
      <div className="h-px bg-line/10" />
      <PairRow
        pair={match.pairB}
        score={match.scoreB}
        isWinner={match.winnerId !== undefined && match.winnerId === match.pairB?.id}
      />
      {match.scheduledAt && !match.winnerId && (
        <div className="absolute -bottom-5 left-0 right-0 text-center text-[10px] text-sand-50/50">
          {new Date(match.scheduledAt).toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      )}
    </div>
  )
}

function PairRow({
  pair,
  score,
  isWinner,
}: {
  pair?: Pair
  score?: number
  isWinner: boolean
}) {
  return (
    <div
      className={`flex items-center justify-between gap-2 px-3 py-2 text-sm ${
        isWinner ? 'bg-brand-500/15 text-sand-50' : 'text-sand-50/80'
      }`}
    >
      <span className="truncate font-medium">
        {pair ? pair.name : <span className="text-sand-50/30">A definir</span>}
      </span>
      <span
        className={`font-mono text-sm ${
          isWinner ? 'font-bold text-brand-500' : 'text-sand-50/40'
        }`}
      >
        {score ?? '—'}
      </span>
    </div>
  )
}

function groupByRound(matches: Match[]): Match[][] {
  const map = new Map<number, Match[]>()
  for (const m of matches) {
    if (!map.has(m.round)) map.set(m.round, [])
    map.get(m.round)!.push(m)
  }
  return [...map.entries()]
    .sort(([a], [b]) => a - b)
    .map(([, ms]) => ms.sort((a, b) => a.position - b.position))
}

function findChampion(matches: Match[]): Pair | undefined {
  const lastRound = Math.max(...matches.map((m) => m.round))
  const final = matches.find((m) => m.round === lastRound)
  if (!final?.winnerId) return undefined
  return final.winnerId === final.pairA?.id ? final.pairA : final.pairB
}
