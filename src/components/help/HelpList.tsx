import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { helpItems } from '@/data'
import { deepLinkToHref } from '@/lib/deepLink'
import { colors } from '@/theme/colors'

export function HelpList() {
  const router = useRouter()

  return (
    <View style={styles.list}>
      {helpItems.map((item) => (
        <Pressable
          key={item.id}
          style={styles.card}
          onPress={() => router.push(deepLinkToHref(item.deepLink))}
        >
          <Text style={styles.question}>{item.question}</Text>
          <Text style={styles.answer}>{item.answer}</Text>
        </Pressable>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 14,
  },
  question: {
    color: colors.foreground,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  answer: {
    color: colors.foregroundMuted,
    fontSize: 14,
    lineHeight: 20,
  },
})
