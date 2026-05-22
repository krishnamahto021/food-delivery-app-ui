import FontAwesome from '@expo/vector-icons/FontAwesome'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native'
import { LOGOUT_REDIRECT, logout } from '@/lib/logout'
import { colors } from '@/theme/colors'

type LogoutButtonProps = {
  variant?: 'card' | 'drawer'
  onLogout?: () => void
}

export function LogoutButton({
  variant = 'card',
  onLogout,
}: LogoutButtonProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    if (loading) return
    setLoading(true)
    try {
      onLogout?.()
      await logout()
      router.replace(LOGOUT_REDIRECT)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Pressable
      onPress={handleLogout}
      disabled={loading}
      style={({ pressed }) => [
        variant === 'card' ? styles.card : styles.drawer,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.brand} />
      ) : (
        <>
          <FontAwesome
            name="sign-out"
            size={variant === 'drawer' ? 22 : 18}
            color={variant === 'drawer' ? colors.foregroundMuted : colors.brand}
          />
          <Text style={variant === 'drawer' ? styles.drawerLabel : styles.cardLabel}>
            Logout
          </Text>
        </>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  drawer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  pressed: {
    opacity: 0.85,
  },
  cardLabel: {
    color: colors.foreground,
    fontSize: 16,
    fontWeight: '600',
  },
  drawerLabel: {
    color: colors.foregroundMuted,
    fontSize: 15,
    fontWeight: '500',
  },
})
