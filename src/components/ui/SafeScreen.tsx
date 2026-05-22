import { StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export type SafeEdge = 'top' | 'bottom' | 'left' | 'right'

type SafeScreenProps = ViewProps & {
  edges?: SafeEdge[]
  style?: ViewStyle
}

const ALL_EDGES: SafeEdge[] = ['top', 'bottom', 'left', 'right']

export function useSafePadding(edges: SafeEdge[] = ALL_EDGES) {
  const insets = useSafeAreaInsets()

  return {
    paddingTop: edges.includes('top') ? insets.top : 0,
    paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
    paddingLeft: edges.includes('left') ? insets.left : 0,
    paddingRight: edges.includes('right') ? insets.right : 0,
  }
}

export function SafeScreen({
  children,
  edges = ALL_EDGES,
  style,
  ...rest
}: SafeScreenProps) {
  const padding = useSafePadding(edges)

  return (
    <View style={[styles.flex, padding, style]} {...rest}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
})
