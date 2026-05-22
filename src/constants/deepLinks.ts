export const APP_SCHEME = 'fooddeliveryappui' as const

export const DEEP_LINK_PATHS = {
  home: '/',
  search: '/search',
  orders: '/orders',
  profile: '/profile',
  profileSettings: '/profile/settings',
  profileHelp: '/profile/help',
  restaurant: (slug: string) => `/restaurant/${slug}`,
  order: (id: string) => `/orders/${id}`,
} as const

export function buildDeepLinkUrl(path: string): string {
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${APP_SCHEME}://${normalized}`
}
