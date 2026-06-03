import { useState } from 'react'
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, RADIUS, SPACING, SHADOWS } from '@/constants/theme'
import type { GameMode } from '@/types'
import { createGame } from '@/services/gameStore'

const MODES: { id: GameMode; label: string; emoji: string; desc: string }[] = [
  { id: 'photo', label: 'Photo', emoji: '📷', desc: 'Partage uniquement des photos' },
  { id: 'video', label: 'Vidéo', emoji: '🎬', desc: 'Partage uniquement des vidéos' },
  { id: 'mixed', label: 'Mixte', emoji: '🎲', desc: 'Photos et vidéos mélangées' },
]

export default function CreateScreen() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [mode, setMode] = useState<GameMode>('photo')

  function handleCreate() {
    if (!name.trim()) return
    const game = createGame({ hostName: name.trim(), mode })
    router.push(`/lobby/${game.pin}`)
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Nouvelle partie</Text>
        <Text style={styles.subtitle}>Configure ta partie et partage le PIN</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Ton prénom</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ex: Loris"
            placeholderTextColor={COLORS.muted}
            maxLength={20}
            autoFocus
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Mode de jeu</Text>
          <View style={styles.modeList}>
            {MODES.map((m) => (
              <Pressable
                key={m.id}
                style={({ pressed }) => [
                  styles.modeCard,
                  mode === m.id && styles.modeCardActive,
                  pressed && styles.pressed,
                ]}
                onPress={() => setMode(m.id)}
              >
                <Text style={styles.modeEmoji}>{m.emoji}</Text>
                <View style={styles.modeInfo}>
                  <Text style={[styles.modeLabel, mode === m.id && styles.modeLabelActive]}>
                    {m.label}
                  </Text>
                  <Text style={styles.modeDesc}>{m.desc}</Text>
                </View>
                {mode === m.id && <View style={styles.modeDot} />}
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.btnCreate,
            !name.trim() && styles.btnDisabled,
            pressed && name.trim() && styles.pressed,
          ]}
          onPress={handleCreate}
          disabled={!name.trim()}
        >
          <Text style={styles.btnCreateText}>Créer la partie</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  backBtn: {
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  backText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  content: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xxxl,
    gap: SPACING.xxl,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: -SPACING.lg,
  },
  section: {
    gap: SPACING.md,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 16,
    fontSize: 17,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modeList: {
    gap: SPACING.sm,
  },
  modeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modeCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceElevated,
    ...SHADOWS.sm,
  },
  modeEmoji: {
    fontSize: 28,
  },
  modeInfo: {
    flex: 1,
    gap: 2,
  },
  modeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  modeLabelActive: {
    color: COLORS.text,
  },
  modeDesc: {
    fontSize: 13,
    color: COLORS.muted,
  },
  modeDot: {
    width: 10,
    height: 10,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
  },
  btnCreate: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOWS.md,
  },
  btnDisabled: {
    opacity: 0.4,
  },
  btnCreateText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
})
