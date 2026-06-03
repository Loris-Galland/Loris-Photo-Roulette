import type { Game, Player, GameMode, CreateGameParams, JoinGameParams } from '@/types'

function generatePin(): string {
  const arr = new Uint32Array(1)
  crypto.getRandomValues(arr)
  return (100000 + (arr[0] % 900000)).toString()
}

function generateId(): string {
  const arr = new Uint8Array(6)
  crypto.getRandomValues(arr)
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('')
}

const AVATAR_COLORS = [
  '#7C3AED', '#EC4899', '#F59E0B', '#10B981',
  '#3B82F6', '#EF4444', '#8B5CF6', '#06B6D4',
]

let currentGame: Game | null = null

export function createGame(params: CreateGameParams): Game {
  const hostId = generateId()
  const host: Player = {
    id: hostId,
    name: params.hostName,
    avatarColor: AVATAR_COLORS[0],
    isHost: true,
    score: 0,
    hasUploaded: false,
  }
  currentGame = {
    pin: generatePin(),
    mode: params.mode,
    status: 'lobby',
    players: [host],
    rounds: [],
    currentRound: 0,
    maxPhotosPerPlayer: params.maxPhotosPerPlayer ?? 1,
    createdAt: new Date().toISOString(),
    hostId,
  }
  return currentGame
}

export function joinGame(params: JoinGameParams, game: Game): Game {
  const playerId = generateId()
  const colorIndex = game.players.length % AVATAR_COLORS.length
  const player: Player = {
    id: playerId,
    name: params.playerName,
    avatarColor: AVATAR_COLORS[colorIndex],
    isHost: false,
    score: 0,
    hasUploaded: false,
  }
  return { ...game, players: [...game.players, player] }
}

export function getGame(): Game | null {
  return currentGame
}

export function setGame(game: Game): void {
  currentGame = game
}

export function clearGame(): void {
  currentGame = null
}

export { AVATAR_COLORS }
