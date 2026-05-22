import { FlatList, StyleSheet, Text, View } from 'react-native'
import { RestaurantCard } from '@/components/restaurants/RestaurantCard'
import { CategoryChips } from '@/components/restaurants/CategoryChips'
import { SearchInput } from '@/components/search/SearchInput'
import { AppLogo } from '@/components/ui/AppLogo'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { APP_NAME, EMPTY_VENUES, HOME_GREETING } from '@/constants'
import { useRestaurantSearch } from '@/hooks/useRestaurantSearch'
import { colors } from '@/theme/colors'

export default function HomeScreen() {
  const { query, setQuery, categorySlug, setCategorySlug, results } =
    useRestaurantSearch()

  return (
    <SafeScreen edges={['top', 'left', 'right']} style={styles.safe}>
      <FlatList
        style={styles.container}
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <AppLogo size={36} />
              <View style={styles.brandCopy}>
                <Text style={styles.brandName}>{APP_NAME}</Text>
                <Text style={styles.greeting}>{HOME_GREETING}</Text>
              </View>
            </View>
            <SearchInput value={query} onChangeText={setQuery} />
            <CategoryChips
              selectedSlug={categorySlug}
              onSelect={setCategorySlug}
            />
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>{EMPTY_VENUES}</Text>
          </View>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
  },
  header: {
    gap: 16,
    paddingBottom: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  brandCopy: {
    flex: 1,
  },
  brandName: {
    color: colors.foreground,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  greeting: {
    color: colors.foregroundMuted,
    fontSize: 13,
    marginTop: 2,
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
