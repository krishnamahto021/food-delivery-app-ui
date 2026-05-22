import { StyleSheet, Text, View } from 'react-native'
import FontAwesome from '@expo/vector-icons/FontAwesome'
import { LogoutButton } from '@/components/profile/LogoutButton'
import { AppLogo } from '@/components/ui/AppLogo'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { userProfile } from '@/data'
import { useUserPhone } from '@/hooks/useUserPhone'
import { colors } from '@/theme/colors'

export default function ProfileScreen() {
  const { displayPhone } = useUserPhone()

  return (
    <SafeScreen edges={['left', 'right']} style={styles.safe}>
      <View style={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userProfile.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.logoBadge}>
            <AppLogo size={28} />
          </View>
        </View>
        <ScreenHeader title={userProfile.name} subtitle="Your chai account" />
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.iconWrap}>
            <FontAwesome name="phone" size={16} color={colors.brand} />
          </View>
          <View style={styles.rowBody}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>{displayPhone}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <View style={styles.iconWrap}>
            <FontAwesome name="envelope" size={16} color={colors.brand} />
          </View>
          <View style={styles.rowBody}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{userProfile.email}</Text>
          </View>
        </View>
      </View>

      <LogoutButton />
      </View>
    </SafeScreen>
  )
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    gap: 16,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 20,
    alignItems: 'center',
  },
  avatarRing: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.brandMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.brand,
  },
  avatarText: {
    color: colors.brandLight,
    fontSize: 32,
    fontWeight: '800',
  },
  logoBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 125, 12, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBody: {
    flex: 1,
    gap: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginHorizontal: 14,
  },
  label: {
    color: colors.foregroundMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  value: {
    color: colors.foreground,
    fontSize: 16,
    fontWeight: '600',
  },
})
