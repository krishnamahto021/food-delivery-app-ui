import { useRouter } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '../../theme/colors'

const OnboardingScreen = () => {
  const router = useRouter()
  const heroTranslateY = useRef(new Animated.Value(16)).current
  const heroOpacity = useRef(new Animated.Value(0)).current
  const contentTranslateY = useRef(new Animated.Value(24)).current
  const contentOpacity = useRef(new Animated.Value(0)).current
  const ctaScale = useRef(new Animated.Value(0.96)).current
  const scooterOrbit = useRef(new Animated.Value(0)).current
  const arrowShift = useRef(new Animated.Value(0)).current
  const arrowFade = useRef(new Animated.Value(0.7)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(heroTranslateY, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 520,
        delay: 80,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslateY, {
        toValue: 0,
        duration: 520,
        delay: 80,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(ctaScale, {
        toValue: 1,
        delay: 180,
        friction: 7,
        tension: 90,
        useNativeDriver: true,
      }),
    ]).start()

    Animated.loop(
      Animated.timing(scooterOrbit, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start()

    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(arrowShift, {
            toValue: 1,
            duration: 580,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(arrowFade, {
            toValue: 1,
            duration: 580,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(arrowShift, {
            toValue: 0,
            duration: 580,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(arrowFade, {
            toValue: 0.7,
            duration: 580,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]),
    ).start()
  }, [contentOpacity, contentTranslateY, ctaScale, heroOpacity, heroTranslateY])

  const scooterTranslateX = scooterOrbit.interpolate({
    inputRange: [0, 1],
    outputRange: [-400, 400],
  })

  const scooterTranslateY = scooterOrbit.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: [0, -12, 0, -12, 0],
  })

  const scooterRotate = scooterOrbit.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['0deg', '-5deg', '0deg', '5deg', '0deg'],
  })

  const arrowTranslateX = arrowShift.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 12],
  })

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.hero,
            {
              opacity: heroOpacity,
              transform: [{ translateY: heroTranslateY }],
            },
          ]}
        >
          <Animated.View
            style={{
              transform: [
                { translateX: scooterTranslateX },
                { translateY: scooterTranslateY },
                { rotate: scooterRotate },
              ],
            }}
          >
            <Svg width={180} height={180} viewBox="0 0 24 24" fill="none">
              <Path fill="none" d="M0 0h24v24H0z" />
              <Path
                fill={colors.brand}
                d="M16 1c.552 0 1 .448 1 1v.999l5 .001v6l-2.02-.001 2.767 7.596c.163.437.253.91.253 1.404A4 4 0 0119 22c-1.863 0-3.429-1.274-3.874-2.998l-4.252-.001A4 4 0 017 22a4 4 0 01-3.925-3.227A1.2 1.2 0 012 17v-5h9c0 .513.386.936.883.993L12 13h2c.513 0 .936-.386.993-.883L15 12V3h-3V1h4zM7 16a2 2 0 100 4 2 2 0 000-4zm12 0a2 2 0 100 4 2 2 0 000-4zM10 3a1 1 0 011 1v7H2V4a1 1 0 011-1h7zm10 2h-3v2h3V5zM9 5H4v1h5V5z"
              />
            </Svg>
          </Animated.View>
        </Animated.View>

        <View style={styles.contentWrapper}>
          <Animated.View
            style={[
              styles.copyBlock,
              {
                opacity: contentOpacity,
                transform: [{ translateY: contentTranslateY }],
              },
            ]}
          >
            <Text style={styles.title}>Delicious food, delivered fast</Text>
            <Text style={styles.subtitle}>
              Sign in with your phone to start ordering from nearby restaurants.
            </Text>
          </Animated.View>

          <Animated.View style={{ transform: [{ scale: ctaScale }] }}>
            <Pressable
              onPress={() => router.push('/phone-verification')}
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
              <Text style={styles.buttonText}>Get started</Text>
              <Animated.Text
                style={[
                  styles.arrow,
                  { opacity: arrowFade, transform: [{ translateX: arrowTranslateX }] },
                ]}
              >
                →
              </Animated.Text>
            </Pressable>
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default OnboardingScreen

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    marginTop: 24,
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 40,
  },
  copyBlock: {
    gap: 10,
    marginBottom: 20,
  },
  title: {
    color: colors.foreground,
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 42,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.foregroundMuted,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    gap: 8,
    borderRadius: 100,
    backgroundColor: colors.brand,
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.brand,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: colors.brandLight,
  },
  buttonText: {
    color: colors.buttonText,
    fontSize: 18,
    fontWeight: '700',
  },
  arrow: {
    color: colors.buttonText,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 22,
  },
})