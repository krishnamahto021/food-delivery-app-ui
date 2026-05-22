import { Stack, useRouter, useSegments, type Href } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AppLogo } from '@/components/ui/AppLogo'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { CartProvider } from '@/context/CartContext'
import { ROUTES } from '@/constants'
import { fadeScreenOptions, stackScreenDefaults } from '@/navigation/transitions'
import { getIsVerified } from '@/storage/auth'
import { colors } from '@/theme/colors'

SplashScreen.preventAutoHideAsync().catch(() => {})

export const unstable_settings = {
  initialRouteName: '(onboarding)/index',
}

function RootNavigator() {
  const router = useRouter()
  const segments = useSegments()
  const [isReady, setIsReady] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    async function bootstrap() {
      const verified = await getIsVerified()
      setIsVerified(verified)
      setIsReady(true)
      await SplashScreen.hideAsync().catch(() => {})
      setTimeout(() => setShowSplash(false), 480)
    }

    bootstrap()
  }, [])

  useEffect(() => {
    if (!isReady) return
    getIsVerified().then(setIsVerified)
  }, [isReady, segments])

  useEffect(() => {
    if (!isReady) return

    const inOnboarding = segments[0] === '(onboarding)'
    const inTabs = segments[0] === '(tabs)'
    const onDeepLinkRestaurant = segments[0] === 'restaurant'

    if (!isVerified && !inOnboarding && !onDeepLinkRestaurant) {
      router.replace(ROUTES.login as Href)
      return
    }

    if (isVerified && inOnboarding) {
      router.replace(ROUTES.home as Href)
      return
    }

    if (isVerified && !inTabs && !onDeepLinkRestaurant) {
      router.replace(ROUTES.home as Href)
    }
  }, [isReady, isVerified, router, segments])

  return (
    <View style={styles.root}>
      <Stack
        screenOptions={{
          ...stackScreenDefaults,
          contentStyle: {
            flex: 1,
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="(onboarding)" options={fadeScreenOptions} />
        <Stack.Screen name="(tabs)" options={fadeScreenOptions} />
        <Stack.Screen
          name="restaurant/[id]"
          options={{ headerShown: false, animation: 'fade' }}
        />
      </Stack>

      {(!isReady || showSplash) && (
        <SafeScreen style={styles.splashOverlay} pointerEvents="none">
          <AppLogo size={160} animated />
        </SafeScreen>
      )}
    </View>
  )
}

export default function RootLayout() {
  return (
    <SafeAreaProvider style={styles.root}>
      <CartProvider>
        <RootNavigator />
      </CartProvider>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  splashOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    zIndex: 999,
  },
})
