import { orders } from '@/data'
import type { Order } from '@/types/data'

export function getDeliveredOrders(): Order[] {
  return orders.filter((order) => order.status === 'delivered')
}

export function getDeliveredItemsCount(): number {
  return getDeliveredOrders().reduce((total, order) => total + order.itemCount, 0)
}
