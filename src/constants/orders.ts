import type { OrderStatus } from '@/types/data'

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  delivered: 'Delivered',
  in_progress: 'In progress',
  cancelled: 'Cancelled',
  pending: 'Pending',
}
