import FontAwesome from '@expo/vector-icons/FontAwesome'
import { StyleSheet, View, type ColorValue } from 'react-native'
import { colors } from '@/theme/colors'

type VenueImageProps = {
  categorySlug: string
  size?: 'card' | 'hero'
}

const CATEGORY_STYLE: Record<
  string,
  { icon: 'coffee' | 'cutlery' | 'sun-o' | 'birthday-cake' | 'spoon'; bg: ColorValue }
> = {
  chai: { icon: 'coffee', bg: colors.brandMuted },
  snacks: { icon: 'cutlery', bg: '#5C3D2E' },
  breakfast: { icon: 'sun-o', bg: '#6B4E2E' },
  sweets: { icon: 'birthday-cake', bg: '#7A3B52' },
  meals: { icon: 'spoon', bg: '#4A5D3A' },
}

const DEFAULT_STYLE = { icon: 'coffee' as const, bg: colors.brandMuted }

export function VenueImage({ categorySlug, size = 'card' }: VenueImageProps) {
  const { icon, bg } = CATEGORY_STYLE[categorySlug] ?? DEFAULT_STYLE
  const isHero = size === 'hero'

  return (
    <View
      style={[
        isHero ? styles.hero : styles.card,
        { backgroundColor: bg },
      ]}
    >
      <FontAwesome
        name={icon}
        size={isHero ? 56 : 32}
        color={colors.brandLight}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    width: '100%',
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
