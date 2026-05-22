import FontAwesome from '@expo/vector-icons/FontAwesome'
import { useRouter, type Href } from 'expo-router'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { OrderCard } from '@/components/orders/OrderCard'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { ROUTES } from '@/constants'
import { orders } from '@/data'
import { useCart } from '@/context/CartContext'
import { formatINR } from '@/lib/currency'
import { colors } from '@/theme/colors'

export default function OrdersScreen() {
  const router = useRouter()
  const { items, itemCount, total } = useCart()

  return (
    <SafeScreen edges={['top', 'left', 'right']} style={styles.safe}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OrderCard order={item} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <ScreenHeader title="Orders" subtitle="Your chai & snack orders" />
            <Pressable
              onPress={() => router.push(ROUTES.cart as Href)}
              style={({ pressed }) => [styles.cartCard, pressed && styles.cartCardPressed]}
            >
              <View style={styles.cartCardHeader}>
                <View style={styles.cartIconWrap}>
                  <FontAwesome name="shopping-cart" size={18} color={colors.brand} />
                </View>
                <View style={styles.cartCardCopy}>
                  <Text style={styles.cartCardTitle}>Cart items</Text>
                  <Text style={styles.cartCardMeta}>
                    {itemCount > 0
                      ? `${itemCount} item${itemCount === 1 ? '' : 's'} · ${formatINR(total)}`
                      : 'No items in cart yet'}
                  </Text>
                </View>
                <FontAwesome name="chevron-right" size={14} color={colors.foregroundMuted} />
              </View>
              {items.length > 0 ? (
                <View style={styles.previewList}>
                  {items.slice(0, 2).map((item) => (
                    <Text key={item.restaurantId} style={styles.previewItem} numberOfLines={1}>
                      {item.quantity}× {item.name}
                    </Text>
                  ))}
                  {items.length > 2 ? (
                    <Text style={styles.previewMore}>+{items.length - 2} more</Text>
                  ) : null}
                </View>
              ) : null}
            </Pressable>
            <Text style={styles.sectionTitle}>Order history</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No orders yet</Text>
          </View>
        }
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
    </SafeScreen>
  )
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  header: {
    gap: 16,
    marginBottom: 8,
  },
  cartCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  cartCardPressed: {
    opacity: 0.92,
  },
  cartCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cartIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 125, 12, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartCardCopy: {
    flex: 1,
    gap: 2,
  },
  cartCardTitle: {
    color: colors.foreground,
    fontSize: 16,
    fontWeight: '700',
  },
  cartCardMeta: {
    color: colors.foregroundMuted,
    fontSize: 13,
  },
  previewList: {
    gap: 4,
    paddingTop: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  previewItem: {
    color: colors.foregroundMuted,
    fontSize: 13,
  },
  previewMore: {
    color: colors.brandLight,
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    color: colors.foreground,
    fontSize: 17,
    fontWeight: '700',
  },
  empty: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.foregroundMuted,
    fontSize: 15,
  },
})
