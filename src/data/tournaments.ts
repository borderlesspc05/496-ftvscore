import type { Match, Pair, Tournament } from '../types'
import { players } from './players'

const pairs: Pair[] = [
  { id: 'd1', name: 'Junior & Gabriel', players: [players[1], players[0]] },
  { id: 'd2', name: 'Diego & Tiago', players: [players[4], players[5]] },
  { id: 'd3', name: 'Lucas & Rafa', players: [players[2], players[3]] },
  { id: 'd4', name: 'André & Felipe', players: [players[8], players[10]] },
  { id: 'd5', name: 'Vinícius & Henrique', players: [players[12], players[15]] },
  { id: 'd6', name: 'Pedro & Marcos', players: [players[7], players[9]] },
  { id: 'd7', name: 'Bruno & Caio', players: [players[6], players[11]] },
  { id: 'd8', name: 'Eduardo & Murilo', players: [players[14], players[13]] },
]

/** Build a single-elimination 8-pair bracket. Round 1 has 4 matches, R2 has 2, R3 (final) has 1. */
function buildBracket(seedPairs: Pair[]): Match[] {
  const r1: Match[] = [
    {
      id: 'm1',
      round: 1,
      position: 0,
      pairA: seedPairs[0],
      pairB: seedPairs[7],
      scoreA: 6,
      scoreB: 3,
      winnerId: seedPairs[0].id,
    },
    {
      id: 'm2',
      round: 1,
      position: 1,
      pairA: seedPairs[3],
      pairB: seedPairs[4],
      scoreA: 4,
      scoreB: 6,
      winnerId: seedPairs[4].id,
    },
    {
      id: 'm3',
      round: 1,
      position: 2,
      pairA: seedPairs[1],
      pairB: seedPairs[6],
      scoreA: 6,
      scoreB: 5,
      winnerId: seedPairs[1].id,
    },
    {
      id: 'm4',
      round: 1,
      position: 3,
      pairA: seedPairs[2],
      pairB: seedPairs[5],
      scoreA: 2,
      scoreB: 6,
      winnerId: seedPairs[5].id,
    },
  ]
  const winner = (m: Match): Pair | undefined =>
    m.winnerId === m.pairA?.id ? m.pairA : m.winnerId === m.pairB?.id ? m.pairB : undefined

  const r2: Match[] = [
    {
      id: 'm5',
      round: 2,
      position: 0,
      pairA: winner(r1[0]),
      pairB: winner(r1[1]),
      scoreA: 6,
      scoreB: 4,
      winnerId: winner(r1[0])?.id,
    },
    {
      id: 'm6',
      round: 2,
      position: 1,
      pairA: winner(r1[2]),
      pairB: winner(r1[3]),
      scheduledAt: '2026-05-08T18:00:00-03:00',
    },
  ]
  const r3: Match[] = [
    {
      id: 'm7',
      round: 3,
      position: 0,
      pairA: winner(r2[0]),
      pairB: undefined,
      scheduledAt: '2026-05-09T19:00:00-03:00',
    },
  ]
  return [...r1, ...r2, ...r3]
}

export const tournaments: Tournament[] = [
  {
    id: 't1',
    name: 'Open FTV 496 — Etapa Ribeirão',
    city: 'Ribeirão Preto, SP',
    startDate: '2026-05-07',
    endDate: '2026-05-09',
    status: 'live',
    organizer: 'Arena FTV Ribeirão',
    pairsCount: 8,
    prize: 'R$ 12.000',
    coverColor: 'from-brand-500 to-navy-700',
    bracket: buildBracket(pairs),
  },
  {
    id: 't2',
    name: 'Copa Sand 496 — Litoral',
    city: 'Santos, SP',
    startDate: '2026-06-14',
    endDate: '2026-06-16',
    status: 'upcoming',
    organizer: 'Arena Praia Grande',
    pairsCount: 16,
    prize: 'R$ 20.000',
    coverColor: 'from-navy-700 to-brand-500',
    bracket: buildBracket(pairs),
  },
  {
    id: 't3',
    name: 'Brasileirão FTV 2025 — Final',
    city: 'Rio de Janeiro, RJ',
    startDate: '2025-12-10',
    endDate: '2025-12-12',
    status: 'finished',
    organizer: 'CBFTV',
    pairsCount: 8,
    prize: 'R$ 50.000',
    coverColor: 'from-navy-800 to-brand-600',
    bracket: buildBracket(pairs),
  },
]

export const tournamentsById: Record<string, Tournament> = Object.fromEntries(
  tournaments.map((t) => [t.id, t]),
)
