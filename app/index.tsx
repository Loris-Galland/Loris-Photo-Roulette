import { View, Text, StyleSheet, Pressable, Image } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, RADIUS, SPACING, SHADOWS } from '@/constants/theme'

export default function HomeScreen() {
  const router = useRouter()

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.logoWrapper}>
          <Text style={styles.logoEmoji}>📸</Text>
        </View>
        <Text style={styles.title}>PhotoRoulette</Text>
        <Text style={styles.subtitle}>Devine à qui appartient la photo</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [styles.btnPrimary, pressed && styles.pressed]}
          onPress={() => router.push('/create')}
        >
          <Text style={styles.btnPrimaryText}>Créer une partie</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.btnSecondary, pressed && styles.pressed]}
          onPress={() => router.push('/join')}
        >
          <Text style={styles.btnSecondaryText}>Rejoindre avec un PIN</Text>
        </Pressable>
      </View>

      <Text style={styles.tagline}>Jusqu'à 16 photos par manche · Photo · Vidéo · Mixte</Text>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: SPACING.xxl,
    justifyContent: 'space-between',
    paddingBottom: SPACING.xxxl,
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  logoWrapper: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
    ...SHADOWS.lg,
  },
  logoEmoji: {
    fontSize: 48,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  actions: {
    gap: SPACING.md,
    marginBottom: SPACING.xxl,
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOWS.md,
  },
  btnPrimaryText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  btnSecondary: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnSecondaryText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  tagline: {
    color: COLORS.muted,
    fontSize: 13,
    textAlign: 'center',
  },
})
