import { DEEP_LINK_PATHS } from './deepLinks'

export const ROUTES = {
  login: '/(onboarding)',
  home: '/(tabs)/(user)/(main)/home',
  search: '/(tabs)/(user)/(main)/Search',
  orders: '/(tabs)/(user)/(main)/Orders',
  profile: '/(tabs)/(user)/(main)/(profile)',
  profileMyOrders: '/(tabs)/(user)/(main)/(profile)/MyOrders',
  profileSettings: '/(tabs)/(user)/(main)/(profile)/Settings',
  profileHelp: '/(tabs)/(user)/(main)/(profile)/Help',
  restaurantDetail: '/(tabs)/(user)/(main)/home/restaurant/[id]' as const,
  restaurant: (id: string) => `/(tabs)/(user)/(main)/home/restaurant/${id}` as const,
  cart: '/(tabs)/(user)/(main)/Orders/cart',
  deepLinkRestaurant: (id: string) => `/restaurant/${id}` as const,
} as const

export const DEEP_LINK_HREF_MAP: Record<string, string> = {
  [DEEP_LINK_PATHS.home]: ROUTES.home,
  [DEEP_LINK_PATHS.search]: ROUTES.search,
  [DEEP_LINK_PATHS.orders]: ROUTES.orders,
  [DEEP_LINK_PATHS.profile]: ROUTES.profile,
  [DEEP_LINK_PATHS.profileSettings]: ROUTES.profileSettings,
  [DEEP_LINK_PATHS.profileHelp]: ROUTES.profileHelp,
  [DEEP_LINK_PATHS.profileMyOrders]: ROUTES.profileMyOrders,
}
