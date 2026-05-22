import { FlatList, StyleSheet, Text, View } from 'react-native'
import { EMPTY_VENUES } from '@/constants'
import type { Restaurant } from '@/types/data'
import { colors } from '@/theme/colors'
import { RestaurantCard } from './RestaurantCard'

type RestaurantListProps = {
  restaurants: Restaurant[]
  ListHeaderComponent?: React.ReactElement | null
}

export function RestaurantList({
  restaurants: items,
  ListHeaderComponent,
}: RestaurantListProps) {
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <RestaurantCard restaurant={item} />}
      ListHeaderComponent={ListHeaderComponent ?? undefined}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{EMPTY_VENUES}</Text>
        </View>
      }
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  )
}

const styles = StyleSheet.create({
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
