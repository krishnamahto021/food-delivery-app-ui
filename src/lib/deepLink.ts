import { DEEP_LINK_HREF_MAP, ROUTES } from '@/constants'
import type { DeepLink } from '@/types/data'
import type { Href } from 'expo-router'

/** Maps JSON deep-link paths to Expo Router hrefs. */
export function deepLinkToHref(deepLink: DeepLink): Href {
  const mapped = DEEP_LINK_HREF_MAP[deepLink.path]
  if (mapped) return mapped as Href

  const restaurantMatch = deepLink.path.match(/^\/restaurant\/(.+)$/)
  if (restaurantMatch) {
    return ROUTES.restaurant(restaurantMatch[1]) as Href
  }

  const orderMatch = deepLink.path.match(/^\/orders\/(.+)$/)
  if (orderMatch) {
    return ROUTES.orders
  }

  return ROUTES.home as Href
}
