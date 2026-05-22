import { Stack, useRouter, useSegments, type Href } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { getIsVerified } from '../storage/auth'
import { colors } from '../theme/colors'

export const unstable_settings = {
  initialRouteName: '(onboarding)/index',
}

function RootNavigator() {
  const router = useRouter()
  const segments = useSegments()
  const insets = useSafeAreaInsets()
  const [isReady, setIsReady] = useState(false)
  const [isVerified, setIsVerified] = useState(false)

  useEffect(() => {
    getIsVerified().then((verified) => {
      setIsVerified(verified)
      setIsReady(true)
    })
  }, [])

  useEffect(() => {
    if (!isReady) return
    getIsVerified().then(setIsVerified)
  }, [isReady, segments])

  useEffect(() => {
    if (!isReady) return

    const inOnboarding = segments[0] === '(onboarding)'
    const inTabs = segments[0] === '(tabs)'

    if (!isVerified && !inOnboarding) {
      router.replace('/(onboarding)')
      return
    }

    if (isVerified && !inTabs) {
      router.replace('/(tabs)/(user)/(main)/' as Href)
    }
  }, [isReady, isVerified, router, segments])

  if (!isReady) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    )
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          flex: 1,
          backgroundColor: colors.background,
          paddingTop: insets.top,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      }}
    />
  )
}

export default function RootLayout() {
  return (
    <SafeAreaProvider style={styles.root}>
      <RootNavigator />
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
})
