import { StyleSheet, Text, View } from 'react-native'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { colors } from '@/theme/colors'

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Settings"
        subtitle="Notifications, language, and account preferences"
      />
      <View style={styles.card}>
        <Text style={styles.row}>Push notifications</Text>
        <Text style={styles.row}>Language</Text>
        <Text style={styles.row}>Privacy</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    color: colors.foreground,
    fontSize: 15,
    fontWeight: '500',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
})
