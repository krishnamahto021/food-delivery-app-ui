import { StyleSheet, View } from 'react-native'
import { RestaurantList } from '@/components/restaurants/RestaurantList'
import { SearchInput } from '@/components/search/SearchInput'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { SEARCH_PLACEHOLDER } from '@/constants'
import { useRestaurantSearch } from '@/hooks/useRestaurantSearch'
import { colors } from '@/theme/colors'

export default function SearchScreen() {
  const { query, setQuery, results } = useRestaurantSearch()

  return (
    <SafeScreen edges={['top', 'left', 'right']} style={styles.safe}>
      <View style={styles.container}>
        <ScreenHeader
          title="Search"
          subtitle="Find masala chai, kulhad, snacks, and tapris"
        />
        <SearchInput
          value={query}
          onChangeText={setQuery}
          placeholder={SEARCH_PLACEHOLDER}
        />
        <View style={styles.list}>
          <RestaurantList restaurants={results} />
        </View>
      </View>
    </SafeScreen>
  )
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 14,
  },
  list: {
    flex: 1,
  },
})
