import { Stack, useRouter, useSegments } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { getIsVerified } from '../storage/auth'
import { colors } from '../theme/colors'

export const unstable_settings = {
  initialRouteName: '(onboarding)/index',
}

export default function RootLayout() {
  const router = useRouter()
  const segments = useSegments()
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

    const inOnboarding = segments[0] === '(onboarding)'
    const inTabs = segments[0] === '(tabs)'

    if (!isVerified && !inOnboarding) {
      router.replace('/(onboarding)')
      return
    }

    if (isVerified && !inTabs) {
      router.replace('/(tabs)/(user)')
    }
  }, [isReady, isVerified, router, segments])

  if (!isReady) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    )
  }

  return <Stack screenOptions={{ headerShown: false }} />
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
})
