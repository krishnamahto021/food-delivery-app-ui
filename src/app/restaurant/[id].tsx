import { Redirect, useLocalSearchParams, type Href } from 'expo-router'
import { ROUTES } from '@/constants'
import { getRestaurantByRouteId } from '@/lib/data'
import { restaurantDetailHref } from '@/lib/restaurantNavigation'

/** Handles foodapp://restaurant/123 and redirects into the Home nested stack. */
export default function DeepLinkRestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const restaurant = getRestaurantByRouteId(id ?? '')

  if (!restaurant) {
    return <Redirect href={ROUTES.home as Href} />
  }

  return (
    <Redirect
      href={restaurantDetailHref(
        restaurant.routeId,
        restaurant.name,
        restaurant.price,
      )}
    />
  )
}
