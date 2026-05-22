import { StyleSheet, Text, View } from 'react-native'
import { colors } from '@/theme/colors'

type ScreenHeaderProps = {
  title: string
  subtitle?: string
}

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    gap: 4,
    marginBottom: 14,
  },
  title: {
    color: colors.foreground,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.foregroundMuted,
    fontSize: 14,
    lineHeight: 20,
  },
})
