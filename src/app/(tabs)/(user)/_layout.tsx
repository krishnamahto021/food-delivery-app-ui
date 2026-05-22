import { Stack } from 'expo-router'
import { colors } from '@/theme/colors'

export default function UserLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="(main)" />
      <Stack.Screen name="restaurant" />
    </Stack>
  )
}
