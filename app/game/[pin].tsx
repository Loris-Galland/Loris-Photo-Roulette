import { useState } from 'react'
import { View, Text, StyleSheet, Pressable, FlatList, Dimensions } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, RADIUS, SPACING, SHADOWS } from '@/constants/theme'
import { getGame } from '@/services/gameStore'
import type { Player } from '@/types'

const { width } = Dimensions.get('window')
const PHOTO_SIZE = (width - SPACING.xxl * 2 - SPACING.sm * 3) / 4

const MOCK_PHOTOS = Array.from({ length: 16 }, (_, i) => ({
  id: String(i),
  placeholder: `Photo ${i + 1}`,
}))

export default function GameScreen() {
  const { pin } = useLocalSearchParams<{ pin: string }>()
  const router = useRouter()
  const game = getGame()
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null)
  const [round, setRound] = useState(1)

  if (!game) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Partie introuvable</Text>
      </SafeAreaView>
    )
  }

  function handleRefresh() {
    setSelectedPhoto(null)
    setSelectedPlayer(null)
  }

  function handleVote() {
    if (!selectedPhoto || !selectedPlayer) return
    router.push(`/results/${pin}`)
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.roundLabel}>MANCHE {round}</Text>
          <Text style={styles.instruction}>À qui appartient cette photo ?</Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.refreshBtn, pressed && styles.pressed]}
          onPress={handleRefresh}
        >
          <Text style={styles.refreshText}>🔄 Relancer</Text>
        </Pressable>
      </View>

      <View style={styles.grid}>
        {MOCK_PHOTOS.map((photo) => (
          <Pressable
            key={photo.id}
            style={({ pressed }) => [
              styles.photoCell,
              selectedPhoto === photo.id && styles.photoCellSelected,
              pressed && styles.pressed,
            ]}
            onPress={() => setSelectedPhoto(photo.id)}
          >
            <View style={styles.photoPlaceholder}>
              <Text style={styles.photoPlaceholderText}>📷</Text>
            </View>
            {selectedPhoto === photo.id && (
              <View style={styles.photoCheckmark}>
                <Text style={styles.photoCheckmarkText}>✓</Text>
              </View>
            )}
          </Pressable>
        ))}
      </View>

      {selectedPhoto && (
        <View style={styles.voteSection}>
          <Text style={styles.voteLabel}>C'est la photo de…</Text>
          <FlatList
            horizontal
            data={game.players}
            keyExtractor={(p) => p.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.playerRow}
            renderItem={({ item: player }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.playerBtn,
                  selectedPlayer === player.id && styles.playerBtnActive,
                  pressed && styles.pressed,
                ]}
                onPress={() => setSelectedPlayer(player.id)}
              >
                <View style={[styles.playerAvatar, { backgroundColor: player.avatarColor }]}>
                  <Text style={styles.playerAvatarText}>{player.name[0].toUpperCase()}</Text>
                </View>
                <Text
                  style={[
                    styles.playerBtnText,
                    selectedPlayer === player.id && styles.playerBtnTextActive,
                  ]}
                >
                  {player.name}
                </Text>
              </Pressable>
            )}
          />

          <Pressable
            style={({ pressed }) => [
              styles.btnVote,
              !selectedPlayer && styles.btnDisabled,
              pressed && selectedPlayer && styles.pressed,
            ]}
            onPress={handleVote}
            disabled={!selectedPlayer}
          >
            <Text style={styles.btnVoteText}>Valider mon vote →</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: SPACING.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  roundLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  instruction: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  refreshBtn: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  refreshText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    justifyContent: 'center',
  },
  photoCell: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  photoCellSelected: {
    borderColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  photoPlaceholder: {
    flex: 1,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoPlaceholderText: {
    fontSize: 22,
  },
  photoCheckmark: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoCheckmarkText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },
  voteSection: {
    flex: 1,
    paddingTop: SPACING.xl,
    gap: SPACING.md,
  },
  voteLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  playerRow: {
    gap: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  playerBtn: {
    alignItems: 'center',
    gap: SPACING.xs,
    padding: SPACING.sm,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    borderColor: 'transparent',
    minWidth: 64,
  },
  playerBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceElevated,
  },
  playerAvatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerAvatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  playerBtnText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  playerBtnTextActive: {
    color: COLORS.text,
  },
  btnVote: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOWS.md,
    marginTop: 'auto',
  },
  btnDisabled: {
    opacity: 0.4,
  },
  btnVoteText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  error: {
    color: COLORS.danger,
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
  },
})
