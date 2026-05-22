import { StyleSheet, Text, View } from 'react-native'
import { colors } from '../../../../theme/colors'

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.foreground,
    fontSize: 24,
    fontWeight: '700',
  },
})