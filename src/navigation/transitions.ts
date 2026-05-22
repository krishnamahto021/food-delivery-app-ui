import { Platform } from 'react-native'
import { colors } from '@/theme/colors'

const iosSpring = {
  animation: 'default' as const,
  animationDuration: 380,
}

export const stackScreenDefaults = {
  headerShown: false,
  contentStyle: { backgroundColor: colors.background },
  animation: Platform.OS === 'ios' ? ('default' as const) : ('slide_from_right' as const),
  animationDuration: 340,
  gestureEnabled: true,
  fullScreenGestureEnabled: Platform.OS === 'ios',
}

export const onboardingScreenOptions = {
  ...stackScreenDefaults,
  animation: 'slide_from_right' as const,
  animationDuration: 360,
}

export const fadeScreenOptions = {
  ...stackScreenDefaults,
  animation: 'fade' as const,
  animationDuration: 280,
}

export const modalScreenOptions = {
  ...stackScreenDefaults,
  presentation: 'modal' as const,
  animation: Platform.OS === 'ios' ? ('default' as const) : ('slide_from_bottom' as const),
  animationDuration: 400,
  gestureEnabled: true,
}

export const restaurantScreenOptions = {
  headerShown: true,
  headerBackTitle: 'Back',
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.foreground,
  headerTitleStyle: { color: colors.foreground, fontWeight: '600' as const },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
  animation: Platform.OS === 'ios' ? iosSpring.animation : ('slide_from_right' as const),
  animationDuration: iosSpring.animationDuration,
  gestureEnabled: true,
  fullScreenGestureEnabled: Platform.OS === 'ios',
}

export const homeStackScreenOptions = {
  headerShown: true,
  headerStyle: { backgroundColor: colors.brand },
  headerTintColor: colors.buttonText,
  headerTitleStyle: { color: colors.buttonText, fontWeight: '700' as const },
  headerBackTitle: 'Back',
  headerShadowVisible: false,
  contentStyle: { backgroundColor: colors.background },
  animation: 'slide_from_right' as const,
  animationDuration: 360,
  gestureEnabled: true,
}
