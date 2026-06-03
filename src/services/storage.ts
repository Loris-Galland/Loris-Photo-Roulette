import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Game } from '@/types'

const GAME_KEY = 'photoroulette_game'
const PLAYER_NAME_KEY = 'photoroulette_player_name'

export async function saveGame(game: Game): Promise<void> {
  await AsyncStorage.setItem(GAME_KEY, JSON.stringify(game))
}

export async function loadGame(): Promise<Game | null> {
  try {
    const raw = await AsyncStorage.getItem(GAME_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (typeof parsed?.pin !== 'string' || !Array.isArray(parsed?.players)) {
      await AsyncStorage.removeItem(GAME_KEY)
      return null
    }
    return parsed as Game
  } catch {
    await AsyncStorage.removeItem(GAME_KEY)
    return null
  }
}

export async function clearSavedGame(): Promise<void> {
  await AsyncStorage.removeItem(GAME_KEY)
}

export async function savePlayerName(name: string): Promise<void> {
  await AsyncStorage.setItem(PLAYER_NAME_KEY, name)
}

export async function loadPlayerName(): Promise<string | null> {
  return AsyncStorage.getItem(PLAYER_NAME_KEY)
}
