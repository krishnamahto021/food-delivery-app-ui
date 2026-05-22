import categoriesJson from './json/categories.json'
import helpJson from './json/help.json'
import ordersJson from './json/orders.json'
import restaurantsJson from './json/restaurants.json'
import userJson from './json/user.json'
import type { Category, HelpItem, Order, Restaurant, UserProfile } from '@/types/data'

export const categories = categoriesJson as Category[]
export const restaurants = restaurantsJson as Restaurant[]
export const orders = ordersJson as Order[]
export const helpItems = helpJson as HelpItem[]
export const userProfile = userJson as UserProfile

export {
  categoriesJson,
  helpJson,
  ordersJson,
  restaurantsJson,
  userJson,
}
