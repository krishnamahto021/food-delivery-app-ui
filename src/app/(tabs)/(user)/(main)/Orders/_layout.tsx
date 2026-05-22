import { Stack } from 'expo-router'
import { colors } from '@/theme/colors'

export default function OrdersStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.brand },
        headerTintColor: colors.buttonText,
        headerTitleStyle: { fontWeight: '700' },
        headerBackTitle: 'Back',
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="cart" options={{ title: 'Your Cart' }} />
    </Stack>
  )
}
