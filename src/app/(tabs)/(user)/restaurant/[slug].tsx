import { Image } from 'expo-image'
import { Stack, useLocalSearchParams } from 'expo-router'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { getRestaurantBySlug } from '@/lib/data'
import { formatINR } from '@/lib/currency'
import { colors } from '@/theme/colors'

export default function RestaurantScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  const restaurant = getRestaurantBySlug(slug ?? '')

  if (!restaurant) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.error}>Restaurant not found</Text>
      </View>
    )
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Stack.Screen options={{ title: restaurant.name }} />
      <Image
        source={{ uri: restaurant.image }}
        style={styles.hero}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.infoCard}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.meta}>
          {restaurant.cuisine} · ★ {restaurant.rating.toFixed(1)} · {restaurant.deliveryMinutes} min
        </Text>
        <View style={styles.tagRow}>
          {restaurant.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.fee}>Delivery fee {formatINR(restaurant.deliveryFee)}</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  hero: {
    width: '100%',
    height: 240,
  },
  infoCard: {
    margin: 16,
    padding: 18,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: 10,
  },
  name: {
    color: colors.foreground,
    fontSize: 26,
    fontWeight: '800',
  },
  meta: {
    color: colors.foregroundMuted,
    fontSize: 15,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: colors.brandMuted,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  tagText: {
    color: colors.brandLight,
    fontSize: 12,
    fontWeight: '600',
  },
  fee: {
    color: colors.foregroundMuted,
    fontSize: 14,
    marginTop: 4,
  },
  error: {
    color: colors.foregroundMuted,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
})
