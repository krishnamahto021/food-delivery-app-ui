import { Image } from 'expo-image'
import { useRouter, type Href } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { ROUTES } from '@/constants'
import { formatINR } from '@/lib/currency'
import type { Restaurant } from '@/types/data'
import { colors } from '@/theme/colors'

const PLACEHOLDER = require('../../../assets/images/icon.png')

type RestaurantCardProps = {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const router = useRouter()

  return (
    <Pressable
      onPress={() => router.push(ROUTES.restaurant(restaurant.slug) as Href)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={{ uri: restaurant.image }}
        placeholder={PLACEHOLDER}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.body}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.meta}>
          {restaurant.cuisine} · {restaurant.deliveryMinutes} min · {formatINR(restaurant.deliveryFee)} fee
        </Text>
        <Text style={styles.rating}>★ {restaurant.rating.toFixed(1)}</Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: 100,
    height: 100,
    backgroundColor: colors.brandMuted,
  },
  body: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
    gap: 4,
  },
  name: {
    color: colors.foreground,
    fontSize: 17,
    fontWeight: '700',
  },
  meta: {
    color: colors.foregroundMuted,
    fontSize: 12,
  },
  rating: {
    color: colors.brandLight,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
})
