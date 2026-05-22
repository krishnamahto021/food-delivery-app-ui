import { useMemo, useState } from 'react'
import { restaurants } from '@/data'
import { searchRestaurants } from '@/lib/search'

export function useRestaurantSearch(initialQuery = '', initialCategory = 'all') {
  const [query, setQuery] = useState(initialQuery)
  const [categorySlug, setCategorySlug] = useState(initialCategory)

  const results = useMemo(
    () => searchRestaurants(restaurants, query, categorySlug),
    [query, categorySlug],
  )

  return {
    query,
    setQuery,
    categorySlug,
    setCategorySlug,
    results,
  }
}
