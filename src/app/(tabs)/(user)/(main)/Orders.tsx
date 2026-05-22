import { StyleSheet, View } from 'react-native'
import { OrderList } from '@/components/orders/OrderList'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { colors } from '@/theme/colors'

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Orders" subtitle="Your order history" />
      <OrderList />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
})
