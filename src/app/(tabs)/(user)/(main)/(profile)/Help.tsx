import { StyleSheet, View } from 'react-native'
import { HelpList } from '@/components/help/HelpList'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { colors } from '@/theme/colors'

export default function HelpScreen() {
  return (
    <SafeScreen edges={['left', 'right']} style={styles.safe}>
      <View style={styles.container}>
        <ScreenHeader title="Help" subtitle="Chai orders, tapris, and delivery" />
        <HelpList />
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
})
