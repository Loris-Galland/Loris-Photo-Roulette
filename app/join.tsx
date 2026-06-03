import { useState } from 'react'
import { View, Text, StyleSheet, Pressable, TextInput } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, RADIUS, SPACING, SHADOWS } from '@/constants/theme'

export default function JoinScreen() {
  const router = useRouter()
  const [pin, setPin] = useState('')
  const [name, setName] = useState('')

  function handleJoin() {
    if (pin.length !== 6 || !name.trim()) return
    router.push(`/lobby/${pin}`)
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Retour</Text>
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>Rejoindre une partie</Text>
        <Text style={styles.subtitle}>Saisis le PIN donné par l'hôte</Text>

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
          <Text style={styles.label}>Code PIN</Text>
          <TextInput
            style={[styles.input, styles.pinInput]}
            value={pin}
            onChangeText={(t) => setPin(t.replace(/\D/g, '').slice(0, 6))}
            placeholder="000000"
            placeholderTextColor={COLORS.muted}
            keyboardType="number-pad"
            maxLength={6}
          />
          <Text style={styles.pinHint}>{pin.length}/6 chiffres</Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.btnJoin,
            (pin.length !== 6 || !name.trim()) && styles.btnDisabled,
            pressed && pin.length === 6 && name.trim() && styles.pressed,
          ]}
          onPress={handleJoin}
          disabled={pin.length !== 6 || !name.trim()}
        >
          <Text style={styles.btnJoinText}>Rejoindre</Text>
        </Pressable>
      </View>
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
    flex: 1,
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.lg,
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
    gap: SPACING.sm,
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
  pinInput: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 8,
    textAlign: 'center',
  },
  pinHint: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'right',
  },
  btnJoin: {
    backgroundColor: COLORS.secondary,
    borderRadius: RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOWS.md,
  },
  btnDisabled: {
    opacity: 0.4,
  },
  btnJoinText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
})
