import { StyleSheet, View } from 'react-native'
import { HelpList } from '@/components/help/HelpList'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { colors } from '@/theme/colors'

export default function HelpScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Help" subtitle="Quick answers and shortcuts" />
      <HelpList />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
})
