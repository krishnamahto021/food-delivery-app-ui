import { Stack, useLocalSearchParams, useRouter, type Href } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { VenueImage } from '@/components/restaurants/VenueImage'
import { useSafePadding } from '@/components/ui/SafeScreen'
import { ROUTES } from '@/constants'
import { useCart } from '@/context/CartContext'
import { formatINR } from '@/lib/currency'
import { getRestaurantByRouteId } from '@/lib/data'
import { colors } from '@/theme/colors'

export default function RestaurantDetailScreen() {
  const router = useRouter()
  const { addItem } = useCart()
  const bottomPadding = useSafePadding(['bottom'])
  const { id, name, price } = useLocalSearchParams<{
    id: string
    name?: string
    price?: string
  }>()

  const restaurant = getRestaurantByRouteId(id ?? '')
  const displayName = name ?? restaurant?.name ?? 'Tapri'
  const displayPrice = Number(price ?? restaurant?.price ?? 0)
  const categorySlug = restaurant?.categorySlug ?? 'chai'

  const goToCart = async () => {
    if (!restaurant) return

    await addItem(
      {
        restaurantId: restaurant.id,
        name: displayName,
        price: displayPrice,
      },
      1,
    )

    router.navigate(ROUTES.cart as Href)
  }

  if (!restaurant && !name) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.error}>Tapri not found</Text>
      </View>
    )
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, bottomPadding]}
      showsVerticalScrollIndicator={false}
    >
      <Stack.Screen options={{ title: displayName }} />
      <VenueImage categorySlug={categorySlug} size="hero" />
      <View style={styles.infoCard}>
        <Text style={styles.name}>{displayName}</Text>
        {restaurant ? (
          <>
            <Text style={styles.meta}>
              {restaurant.cuisine} · ★ {restaurant.rating.toFixed(1)} · {restaurant.deliveryMinutes} min
            </Text>
            <Text style={styles.specialty}>{restaurant.specialty}</Text>
            <View style={styles.tagRow}>
              {restaurant.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.fee}>Delivery fee {formatINR(restaurant.deliveryFee)}</Text>
          </>
        ) : null}
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Featured item</Text>
          <Text style={styles.priceValue}>{formatINR(displayPrice)}</Text>
        </View>
        <Pressable onPress={goToCart} style={styles.button}>
          <Text style={styles.buttonText}>Add to cart</Text>
        </Pressable>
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
    paddingBottom: 16,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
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
  specialty: {
    color: colors.brandLight,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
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
  priceRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    color: colors.foregroundMuted,
    fontSize: 14,
  },
  priceValue: {
    color: colors.foreground,
    fontSize: 22,
    fontWeight: '800',
  },
  button: {
    marginTop: 8,
    backgroundColor: colors.brand,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: '700',
  },
  error: {
    color: colors.foregroundMuted,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
})
