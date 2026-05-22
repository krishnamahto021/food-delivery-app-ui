import { restaurants, orders, helpItems } from '@/data'
import type { Order, Restaurant } from '@/types/data'

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return restaurants.find((r) => r.slug === slug)
}

export function getRestaurantByRouteId(routeId: string): Restaurant | undefined {
  return restaurants.find((r) => r.routeId === routeId)
}

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id)
}

export function getHelpById(id: string) {
  return helpItems.find((h) => h.id === id)
}
