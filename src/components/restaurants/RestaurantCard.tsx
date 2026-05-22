import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { formatINR } from '@/lib/currency'
import { restaurantDetailHref } from '@/lib/restaurantNavigation'
import type { Restaurant } from '@/types/data'
import { colors } from '@/theme/colors'
import { VenueImage } from './VenueImage'

type RestaurantCardProps = {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const router = useRouter()

  return (
    <Pressable
      onPress={() =>
        router.push(
          restaurantDetailHref(
            restaurant.routeId,
            restaurant.name,
            restaurant.price,
          ),
        )
      }
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <VenueImage categorySlug={restaurant.categorySlug} />
      <View style={styles.body}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.meta}>
          {restaurant.cuisine} · {restaurant.deliveryMinutes} min · {formatINR(restaurant.deliveryFee)} fee
        </Text>
        <Text style={styles.specialty} numberOfLines={1}>
          {restaurant.specialty}
        </Text>
        <Text style={styles.price}>From {formatINR(restaurant.price)}</Text>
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
  specialty: {
    color: colors.brandLight,
    fontSize: 12,
    fontWeight: '500',
  },
  price: {
    color: colors.foreground,
    fontSize: 13,
    fontWeight: '700',
  },
  rating: {
    color: colors.brandLight,
    fontSize: 13,
    fontWeight: '600',
  },
})
