import { Stack } from 'expo-router'
import { homeStackScreenOptions } from '@/navigation/transitions'

export default function HomeStackLayout() {
  return (
    <Stack screenOptions={homeStackScreenOptions}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="restaurant/[id]"
        options={{
          title: 'Tapri Details',
          headerBackTitle: 'Back',
        }}
      />
    </Stack>
  )
}
