import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, RADIUS, SPACING, SHADOWS } from '@/constants/theme'
import { getGame } from '@/services/gameStore'
import type { Player } from '@/types'

function PlayerChip({ player }: { player: Player }) {
  return (
    <View style={[styles.chip, { borderColor: player.avatarColor + '44' }]}>
      <View style={[styles.chipAvatar, { backgroundColor: player.avatarColor }]}>
        <Text style={styles.chipAvatarText}>{player.name[0].toUpperCase()}</Text>
      </View>
      <Text style={styles.chipName}>{player.name}</Text>
      {player.isHost && <Text style={styles.hostBadge}>Hôte</Text>}
    </View>
  )
}

export default function LobbyScreen() {
  const { pin } = useLocalSearchParams<{ pin: string }>()
  const router = useRouter()
  const game = getGame()

  if (!game) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Partie introuvable</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>CODE PIN</Text>
        <Text style={styles.pin}>{pin}</Text>
        <Text style={styles.pinHint}>Partage ce code avec tes amis</Text>
      </View>

      <View style={styles.modeBadgeRow}>
        <View style={styles.modeBadge}>
          <Text style={styles.modeBadgeText}>
            {game.mode === 'photo' ? '📷 Photo' : game.mode === 'video' ? '🎬 Vidéo' : '🎲 Mixte'}
          </Text>
        </View>
        <View style={styles.modeBadge}>
          <Text style={styles.modeBadgeText}>👥 {game.players.length} joueur{game.players.length > 1 ? 's' : ''}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Joueurs dans la partie</Text>

      <FlatList
        data={game.players}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => <PlayerChip player={item} />}
        contentContainerStyle={styles.playerList}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <Text style={styles.waitingText}>En attente de joueurs…</Text>
        <Pressable
          style={({ pressed }) => [styles.btnStart, pressed && styles.pressed]}
          onPress={() => router.push(`/game/${pin}`)}
        >
          <Text style={styles.btnStartText}>Lancer la partie →</Text>
        </Pressable>
      </View>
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
    alignItems: 'center',
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.xl,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  pin: {
    fontSize: 52,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 10,
  },
  pinHint: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  modeBadgeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    justifyContent: 'center',
    marginBottom: SPACING.xxl,
  },
  modeBadge: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modeBadgeText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: SPACING.md,
  },
  playerList: {
    gap: SPACING.sm,
    paddingBottom: SPACING.xl,
  },
  chip: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderWidth: 1,
  },
  chipAvatar: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipAvatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  chipName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  hostBadge: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: COLORS.primary + '22',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  footer: {
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
    alignItems: 'center',
  },
  waitingText: {
    color: COLORS.muted,
    fontSize: 14,
  },
  btnStart: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    paddingHorizontal: SPACING.xxxl,
    ...SHADOWS.md,
    width: '100%',
    alignItems: 'center',
  },
  btnStartText: {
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
