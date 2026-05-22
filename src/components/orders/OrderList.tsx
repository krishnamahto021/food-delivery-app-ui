import { FlatList, StyleSheet, Text, View } from 'react-native'
import { orders } from '@/data'
import { colors } from '@/theme/colors'
import { OrderCard } from './OrderCard'

export function OrderList() {
  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <OrderCard order={item} />}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No orders yet</Text>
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
