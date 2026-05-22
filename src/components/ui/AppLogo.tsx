import FontAwesome from '@expo/vector-icons/FontAwesome'
import { useEffect } from 'react'
import { StyleSheet, View, type ViewStyle } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'
import { colors } from '@/theme/colors'

type AppLogoProps = {
  size?: number
  animated?: boolean
  style?: ViewStyle
}

export function AppLogo({ size = 120, animated = false, style }: AppLogoProps) {
  const scale = useSharedValue(animated ? 0.88 : 1)
  const opacity = useSharedValue(animated ? 0 : 1)
  const iconSize = Math.max(16, Math.round(size * 0.42))

  useEffect(() => {
    if (!animated) return

    opacity.value = withTiming(1, { duration: 600 })
    scale.value = withRepeat(
      withSequence(
        withTiming(1.04, { duration: 1200 }),
        withTiming(1, { duration: 1200 }),
      ),
      -1,
      true,
    )
  }, [animated, opacity, scale])

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }))

  const mark = (
    <View
      style={[
        styles.mark,
        {
          width: size,
          height: size,
          borderRadius: size * 0.28,
        },
      ]}
    >
      <FontAwesome name="coffee" size={iconSize} color={colors.buttonText} />
    </View>
  )

  if (!animated) {
    return <View style={[styles.wrap, style]}>{mark}</View>
  }

  return (
    <Animated.View style={[styles.wrap, animatedStyle, style]}>
      {mark}
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
    borderWidth: 2,
    borderColor: colors.brandLight,
  },
})
