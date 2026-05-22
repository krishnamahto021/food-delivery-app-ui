import { Stack } from 'expo-router'
import { onboardingScreenOptions, stackScreenDefaults } from '@/navigation/transitions'

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={stackScreenDefaults}>
      <Stack.Screen name="index" options={{ animation: 'fade', animationDuration: 400 }} />
      <Stack.Screen name="phone-verification" options={onboardingScreenOptions} />
    </Stack>
  )
}
