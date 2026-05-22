import type { Href } from 'expo-router'
import { ROUTES } from '@/constants'

/** Navigate to restaurant detail with params (id in path only, name/price as query params). */
export function restaurantDetailHref(
  id: string,
  name: string,
  price: number,
): Href {
  return {
    pathname: ROUTES.restaurantDetail,
    params: {
      id,
      name,
      price: String(price),
    },
  } as Href
}
