import { Redirect } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { getIsVerified } from '../storage/auth'
import { colors } from '../theme/colors'

export default function Index() {
  const [isReady, setIsReady] = useState(false)
  const [isVerified, setIsVerified] = useState(false)

  useEffect(() => {
    getIsVerified().then((verified) => {
      setIsVerified(verified)
      setIsReady(true)
    })
  }, [])

  if (!isReady) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    )
  }

  if (isVerified) {
    return <Redirect href="/home" />
  }

  return <Redirect href="/(onboarding)" />
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
})
