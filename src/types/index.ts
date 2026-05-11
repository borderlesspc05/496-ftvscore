export type Role = 'user' | 'organizer' | 'admin'

export interface AppUser {
  uid: string
  email: string
  displayName: string
  role: Role
  createdAt: string
}

export type Side = 'Direito' | 'Esquerdo'

export interface Player {
  id: string
  name: string
  fullName: string
  number: number
  city: string
  state: string
  ftvPoints: number
  side: Side
  ageBracket: string
  photoUrl: string
  career: string
  arena: string
  trophies: string[]
}

export interface Pair {
  id: string
  name: string
  players: [Player, Player]
}

export interface Match {
  id: string
  round: number
  /** Position within the round, 0-indexed top to bottom */
  position: number
  pairA?: Pair
  pairB?: Pair
  scoreA?: number
  scoreB?: number
  winnerId?: string
  scheduledAt?: string
}

export type TournamentStatus = 'upcoming' | 'live' | 'finished'

export interface Tournament {
  id: string
  name: string
  city: string
  startDate: string
  endDate: string
  status: TournamentStatus
  organizer: string
  pairsCount: number
  prize: string
  coverColor: string
  bracket: Match[]
}
