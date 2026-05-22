export const APP_SCHEME = 'foodapp' as const

export const DEEP_LINK_PATHS = {
  home: '/',
  search: '/search',
  orders: '/orders',
  profile: '/profile',
  profileSettings: '/profile/settings',
  profileHelp: '/profile/help',
  profileMyOrders: '/profile/my-orders',
  restaurant: (id: string) => `/restaurant/${id}`,
  order: (id: string) => `/orders/${id}`,
} as const

export function buildDeepLinkUrl(path: string): string {
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${APP_SCHEME}://${normalized}`
}
