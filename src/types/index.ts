export type GameMode = 'photo' | 'video' | 'mixed'

export type GameStatus = 'lobby' | 'playing' | 'voting' | 'results' | 'finished'

export interface Player {
  id: string
  name: string
  avatarColor: string
  isHost: boolean
  score: number
  hasUploaded: boolean
}

export interface MediaItem {
  id: string
  playerId: string
  playerName: string
  uri: string
  type: 'photo' | 'video'
  thumbnail?: string
}

export interface Round {
  roundNumber: number
  media: MediaItem[]
  votes: Vote[]
  currentMediaIndex: number
}

export interface Vote {
  voterId: string
  mediaId: string
  guessedPlayerId: string
  isCorrect: boolean
  points: number
}

export interface Game {
  pin: string
  mode: GameMode
  status: GameStatus
  players: Player[]
  rounds: Round[]
  currentRound: number
  maxPhotosPerPlayer: number
  createdAt: string
  hostId: string
}

export interface CreateGameParams {
  hostName: string
  mode: GameMode
  maxPhotosPerPlayer?: number
}

export interface JoinGameParams {
  pin: string
  playerName: string
}
