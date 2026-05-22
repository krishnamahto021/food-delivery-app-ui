import { useRouter } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native'
import { AppLogo } from '@/components/ui/AppLogo'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from '@/constants'
import { colors } from '@/theme/colors'

const OnboardingScreen = () => {
  const router = useRouter()
  const heroTranslateY = useRef(new Animated.Value(20)).current
  const heroOpacity = useRef(new Animated.Value(0)).current
  const contentTranslateY = useRef(new Animated.Value(28)).current
  const contentOpacity = useRef(new Animated.Value(0)).current
  const ctaScale = useRef(new Animated.Value(0.94)).current
  const arrowShift = useRef(new Animated.Value(0)).current
  const arrowFade = useRef(new Animated.Value(0.7)).current
  const glowOpacity = useRef(new Animated.Value(0.3)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(heroTranslateY, {
        toValue: 0,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 560,
        delay: 120,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslateY, {
        toValue: 0,
        duration: 560,
        delay: 120,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(ctaScale, {
        toValue: 1,
        delay: 220,
        friction: 7,
        tension: 90,
        useNativeDriver: true,
      }),
    ]).start()

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: 0.55,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.3,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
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
  }, [contentOpacity, contentTranslateY, ctaScale, glowOpacity, heroOpacity, heroTranslateY])

  const arrowTranslateX = arrowShift.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 12],
  })

  return (
    <SafeScreen style={styles.container}>
      <Animated.View
        style={[
          styles.hero,
          {
            opacity: heroOpacity,
            transform: [{ translateY: heroTranslateY }],
          },
        ]}
      >
        <Animated.View style={[styles.glow, { opacity: glowOpacity }]} />
        <AppLogo size={180} />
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
          <Text style={styles.brand}>{APP_NAME}</Text>
          <Text style={styles.title}>{APP_TAGLINE}</Text>
          <Text style={styles.subtitle}>{APP_DESCRIPTION}</Text>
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
    </SafeScreen>
  )
}

export default OnboardingScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    marginTop: 8,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.brand,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  copyBlock: {
    gap: 10,
    marginBottom: 24,
  },
  brand: {
    color: colors.brand,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  title: {
    color: colors.foreground,
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 40,
    textAlign: 'center',
    letterSpacing: -0.5,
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
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  buttonPressed: {
    backgroundColor: colors.brandLight,
    transform: [{ scale: 0.98 }],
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
