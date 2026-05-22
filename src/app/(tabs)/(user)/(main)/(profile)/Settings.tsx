import { StyleSheet, Text, View } from 'react-native'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { colors } from '@/theme/colors'

export default function SettingsScreen() {
  return (
    <SafeScreen edges={['left', 'right']} style={styles.safe}>
      <View style={styles.container}>
        <ScreenHeader
          title="Settings"
          subtitle="Chai preferences and account options"
        />
        <View style={styles.card}>
          <Text style={styles.row}>Chai strength: Kadak</Text>
          <Text style={styles.row}>Milk preference: Full cream</Text>
          <Text style={styles.row}>Language: English / Hindi</Text>
          <Text style={styles.row}>Order updates via SMS</Text>
        </View>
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
