import { useRouter } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { ORDER_STATUS_LABELS } from '@/constants'
import { formatINR } from '@/lib/currency'
import { deepLinkToHref } from '@/lib/deepLink'
import type { Order } from '@/types/data'
import { colors } from '@/theme/colors'

type OrderCardProps = {
  order: Order
}

export function OrderCard({ order }: OrderCardProps) {
  const router = useRouter()
  const placedDate = new Date(order.placedAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  })

  return (
    <Pressable
      onPress={() => router.push(deepLinkToHref(order.deepLink))}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <Text style={styles.name}>{order.restaurantName}</Text>
        <Text style={styles.total}>{formatINR(order.total)}</Text>
      </View>
      <Text style={styles.meta}>
        {order.itemCount} items · {placedDate}
      </Text>
      <View style={[styles.badge, badgeStyle(order.status)]}>
        <Text style={[styles.status, statusTextStyle(order.status)]}>
          {ORDER_STATUS_LABELS[order.status]}
        </Text>
      </View>
    </Pressable>
  )
}

function badgeStyle(status: Order['status']) {
  if (status === 'delivered') return { backgroundColor: 'rgba(247, 155, 74, 0.15)' }
  if (status === 'in_progress') return { backgroundColor: 'rgba(255, 125, 12, 0.15)' }
  return { backgroundColor: 'rgba(255, 255, 255, 0.06)' }
}

function statusTextStyle(status: Order['status']) {
  if (status === 'delivered') return { color: colors.brandLight }
  if (status === 'in_progress') return { color: colors.brand }
  return { color: colors.foregroundMuted }
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.9,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  name: {
    color: colors.foreground,
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  total: {
    color: colors.foreground,
    fontSize: 17,
    fontWeight: '700',
  },
  meta: {
    color: colors.foregroundMuted,
    fontSize: 13,
    marginBottom: 10,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  status: {
    fontSize: 12,
    fontWeight: '700',
  },
})
