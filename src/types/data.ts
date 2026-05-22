export type DeepLink = {
  path: string
  url: string
}

export type Category = {
  id: string
  label: string
  slug: string
}

export type Restaurant = {
  id: string
  routeId: string
  slug: string
  name: string
  cuisine: string
  categorySlug: string
  rating: number
  deliveryMinutes: number
  deliveryFee: number
  price: number
  specialty: string
  tags: string[]
  image: string
  deepLink: DeepLink
}

export type OrderStatus = 'delivered' | 'in_progress' | 'cancelled' | 'pending'

export type Order = {
  id: string
  restaurantId: string
  restaurantName: string
  status: OrderStatus
  total: number
  itemCount: number
  placedAt: string
  deepLink: DeepLink
}

export type HelpItem = {
  id: string
  question: string
  answer: string
  deepLink: DeepLink
}

export type UserProfile = {
  id: string
  name: string
  phone: string
  email: string
  deepLink: DeepLink
}
