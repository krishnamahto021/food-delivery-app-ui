import { StyleSheet, View } from 'react-native'
import { RestaurantList } from '@/components/restaurants/RestaurantList'
import { SearchInput } from '@/components/search/SearchInput'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { useRestaurantSearch } from '@/hooks/useRestaurantSearch'
import { colors } from '@/theme/colors'

export default function SearchScreen() {
  const { query, setQuery, results } = useRestaurantSearch()

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Search"
        subtitle="Find food by name, cuisine, or tag"
      />
      <SearchInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search by name, cuisine, or tag…"
      />
      <View style={styles.list}>
        <RestaurantList restaurants={results} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 14,
  },
  list: {
    flex: 1,
  },
})
