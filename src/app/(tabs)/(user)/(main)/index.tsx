import { FlatList, StyleSheet, Text, View } from 'react-native'
import { RestaurantCard } from '@/components/restaurants/RestaurantCard'
import { CategoryChips } from '@/components/restaurants/CategoryChips'
import { SearchInput } from '@/components/search/SearchInput'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { useRestaurantSearch } from '@/hooks/useRestaurantSearch'
import { colors } from '@/theme/colors'

export default function UserHomeScreen() {
  const { query, setQuery, categorySlug, setCategorySlug, results } =
    useRestaurantSearch()

  return (
    <FlatList
      style={styles.container}
      data={results}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <RestaurantCard restaurant={item} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <ScreenHeader
            title="Restaurants"
            subtitle="Discover places near you"
          />
          <SearchInput value={query} onChangeText={setQuery} />
          <CategoryChips
            selectedSlug={categorySlug}
            onSelect={setCategorySlug}
          />
        </View>
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No restaurants found</Text>
        </View>
      }
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  header: {
    gap: 14,
    paddingBottom: 8,
  },
  list: {
    paddingBottom: 24,
  },
  empty: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.foregroundMuted,
    fontSize: 15,
  },
})
