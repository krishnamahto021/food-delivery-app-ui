import { DEEP_LINK_PATHS } from './deepLinks'

export const ROUTES = {
  home: '/(tabs)/(user)/(main)',
  search: '/(tabs)/(user)/(main)/Search',
  orders: '/(tabs)/(user)/(main)/Orders',
  profile: '/(tabs)/(user)/(main)/(profile)',
  profileSettings: '/(tabs)/(user)/(main)/(profile)/Settings',
  profileHelp: '/(tabs)/(user)/(main)/(profile)/Help',
  restaurant: (slug: string) => `/(tabs)/(user)/restaurant/${slug}` as const,
} as const

export const DEEP_LINK_HREF_MAP: Record<string, string> = {
  [DEEP_LINK_PATHS.home]: ROUTES.home,
  [DEEP_LINK_PATHS.search]: ROUTES.search,
  [DEEP_LINK_PATHS.orders]: ROUTES.orders,
  [DEEP_LINK_PATHS.profile]: ROUTES.profile,
  [DEEP_LINK_PATHS.profileSettings]: ROUTES.profileSettings,
  [DEEP_LINK_PATHS.profileHelp]: ROUTES.profileHelp,
}
