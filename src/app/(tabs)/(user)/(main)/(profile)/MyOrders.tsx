import { StyleSheet, View } from 'react-native'
import { OrderList } from '@/components/orders/OrderList'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { ScreenHeader } from '@/components/ui/ScreenHeader'
import { colors } from '@/theme/colors'

export default function MyOrdersScreen() {
  return (
    <SafeScreen edges={['left', 'right']} style={styles.safe}>
      <View style={styles.container}>
        <ScreenHeader title="My Orders" subtitle="Your chai & snack orders" />
        <OrderList />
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
    padding: 16,
  },
})
