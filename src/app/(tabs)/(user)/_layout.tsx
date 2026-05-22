import { Stack } from 'expo-router'
import { stackScreenDefaults } from '@/navigation/transitions'

export default function UserLayout() {
  return (
    <Stack screenOptions={stackScreenDefaults}>
      <Stack.Screen name="(main)" options={{ animation: 'fade', animationDuration: 280 }} />
    </Stack>
  )
}
