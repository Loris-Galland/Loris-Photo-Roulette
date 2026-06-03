import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, RADIUS, SPACING, SHADOWS } from '@/constants/theme'
import { getGame } from '@/services/gameStore'

export default function ResultsScreen() {
  const { pin } = useLocalSearchParams<{ pin: string }>()
  const router = useRouter()
  const game = getGame()

  const sorted = game
    ? [...game.players].sort((a, b) => b.score - a.score)
    : []

  function handlePlayAgain() {
    router.replace(`/lobby/${pin}`)
  }

  function handleHome() {
    router.replace('/')
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.trophy}>🏆</Text>
        <Text style={styles.title}>Résultats</Text>
        <Text style={styles.subtitle}>Voici le classement de la manche</Text>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.list}
        renderItem={({ item: player, index }) => (
          <View
            style={[
              styles.row,
              index === 0 && styles.rowFirst,
            ]}
          >
            <Text style={styles.rank}>
              {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
            </Text>
            <View style={[styles.avatar, { backgroundColor: player.avatarColor }]}>
              <Text style={styles.avatarText}>{player.name[0].toUpperCase()}</Text>
            </View>
            <Text style={styles.playerName}>{player.name}</Text>
            <Text style={styles.score}>{player.score} pts</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.btnPlayAgain, pressed && styles.pressed]}
          onPress={handlePlayAgain}
        >
          <Text style={styles.btnPlayAgainText}>Rejouer</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.btnHome, pressed && styles.pressed]}
          onPress={handleHome}
        >
          <Text style={styles.btnHomeText}>Accueil</Text>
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
    paddingBottom: SPACING.xxl,
    gap: SPACING.sm,
  },
  trophy: {
    fontSize: 56,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  list: {
    gap: SPACING.sm,
    paddingBottom: SPACING.xl,
  },
  row: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  rowFirst: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.surfaceElevated,
    ...SHADOWS.sm,
  },
  rank: {
    fontSize: 22,
    width: 32,
    textAlign: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  playerName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  score: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  btnPlayAgain: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOWS.md,
  },
  btnPlayAgainText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
  },
  btnHome: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnHomeText: {
    color: COLORS.textSecondary,
    fontSize: 17,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
})
