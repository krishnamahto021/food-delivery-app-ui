import { useRouter } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeScreen, useSafePadding } from '@/components/ui/SafeScreen'
import { ROUTES } from '@/constants'
import { useCart } from '@/context/CartContext'
import { formatINR } from '@/lib/currency'
import { colors } from '@/theme/colors'
import type { Href } from 'expo-router'

export default function OrdersCartScreen() {
  const router = useRouter()
  const { items, total, itemCount, removeItem, clear } = useCart()
  const bottomPadding = useSafePadding(['bottom'])

  const checkout = async () => {
    await clear()
    router.navigate(ROUTES.orders as Href)
  }

  return (
    <SafeScreen edges={['left', 'right', 'bottom']} style={styles.safe}>
      <ScrollView contentContainerStyle={[styles.content, bottomPadding]}>
        {items.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptyText}>Add chai from a tapri to get started.</Text>
            <Pressable onPress={() => router.back()} style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Back to orders</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {items.map((item) => (
              <View key={item.restaurantId} style={styles.row}>
                <View style={styles.rowBody}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemMeta}>
                    Qty {item.quantity} · {formatINR(item.price)} each
                  </Text>
                </View>
                <Text style={styles.itemTotal}>
                  {formatINR(item.price * item.quantity)}
                </Text>
                <Pressable onPress={() => removeItem(item.restaurantId)}>
                  <Text style={styles.remove}>Remove</Text>
                </Pressable>
              </View>
            ))}
            <View style={styles.summary}>
              <Text style={styles.summaryLabel}>Items</Text>
              <Text style={styles.summaryValue}>{itemCount}</Text>
            </View>
            <View style={styles.summary}>
              <Text style={styles.summaryLabel}>Total</Text>
              <Text style={styles.summaryValue}>{formatINR(total)}</Text>
            </View>
            <Pressable onPress={checkout} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Place order</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </SafeScreen>
  )
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  empty: {
    paddingVertical: 48,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: {
    color: colors.foreground,
    fontSize: 20,
    fontWeight: '700',
  },
  emptyText: {
    color: colors.foregroundMuted,
    fontSize: 14,
    textAlign: 'center',
  },
  row: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 14,
    gap: 8,
  },
  rowBody: {
    gap: 4,
  },
  itemName: {
    color: colors.foreground,
    fontSize: 16,
    fontWeight: '700',
  },
  itemMeta: {
    color: colors.foregroundMuted,
    fontSize: 13,
  },
  itemTotal: {
    color: colors.brandLight,
    fontSize: 16,
    fontWeight: '700',
  },
  remove: {
    color: colors.brand,
    fontSize: 13,
    fontWeight: '600',
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryLabel: {
    color: colors.foregroundMuted,
    fontSize: 15,
  },
  summaryValue: {
    color: colors.foreground,
    fontSize: 16,
    fontWeight: '700',
  },
  primaryButton: {
    marginTop: 8,
    backgroundColor: colors.brand,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  secondaryButtonText: {
    color: colors.foreground,
    fontWeight: '600',
  },
})
