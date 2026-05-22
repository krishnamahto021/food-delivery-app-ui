import type { Restaurant } from '@/types/data'

export function searchRestaurants(
  list: Restaurant[],
  query: string,
  categorySlug?: string,
): Restaurant[] {
  const normalizedQuery = query.trim().toLowerCase()
  const matchesCategory =
    !categorySlug || categorySlug === 'all'
      ? () => true
      : (r: Restaurant) => r.categorySlug === categorySlug

  if (!normalizedQuery) {
    return list.filter(matchesCategory)
  }

  return list.filter((restaurant) => {
    if (!matchesCategory(restaurant)) return false

    const haystack = [
      restaurant.name,
      restaurant.cuisine,
      restaurant.specialty,
      restaurant.categorySlug,
      ...restaurant.tags,
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(normalizedQuery)
  })
}
