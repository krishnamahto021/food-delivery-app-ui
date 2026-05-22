import { StyleSheet, Text, View } from 'react-native'
import { LogoutButton } from '@/components/profile/LogoutButton'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { userProfile } from '@/data'
import { colors } from '@/theme/colors'

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {userProfile.name.charAt(0).toUpperCase()}
        </Text>
      </View>
      <ScreenHeader title={userProfile.name} subtitle="Account overview" />
      <View style={styles.card}>
        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{userProfile.phone}</Text>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{userProfile.email}</Text>
      </View>
      <LogoutButton />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.brandMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.brand,
  },
  avatarText: {
    color: colors.brandLight,
    fontSize: 28,
    fontWeight: '800',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
  label: {
    color: colors.foregroundMuted,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
  },
  value: {
    color: colors.foreground,
    fontSize: 16,
    fontWeight: '600',
  },
})
