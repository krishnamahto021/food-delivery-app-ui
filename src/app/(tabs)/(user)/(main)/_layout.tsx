import FontAwesome from '@expo/vector-icons/FontAwesome'
import { Tabs, usePathname } from 'expo-router'
import { useEffect } from 'react'
import { StyleSheet, Text, type ColorValue } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCart } from '@/context/CartContext'
import { colors } from '@/theme/colors'

type TabIconName = 'home' | 'search' | 'list-alt' | 'user'

const TAB_BAR_CONTENT_HEIGHT = 72
const TAB_ICON_SIZE = 26

function TabBarIcon({
  name,
  color,
  focused,
}: {
  name: TabIconName
  color: ColorValue
  focused: boolean
}) {
  const scale = useSharedValue(1)

  useEffect(() => {
    scale.value = withSpring(focused ? 1.12 : 1, { damping: 14, stiffness: 280 })
  }, [focused, scale])

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  return (
    <Animated.View style={styles.iconWrap}>
      <Animated.View style={iconStyle}>
        <FontAwesome size={TAB_ICON_SIZE} name={name} color={color} />
      </Animated.View>
    </Animated.View>
  )
}

export default function MainTabLayout() {
  const insets = useSafeAreaInsets()
  const pathname = usePathname()
  const { itemCount } = useCart()
  const tabBarPaddingBottom = Math.max(insets.bottom, 12)
  const hideTabBar =
    pathname.includes('/restaurant/') || pathname.includes('/Orders/cart')

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.foregroundMuted,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: hideTabBar
          ? { display: 'none' }
          : {
              ...styles.tabBar,
              paddingBottom: tabBarPaddingBottom,
              height: TAB_BAR_CONTENT_HEIGHT + tabBarPaddingBottom,
            },
        tabBarItemStyle: styles.tabItem,
        tabBarBadgeStyle: styles.badge,
        tabBarLabel: ({ focused, children, color }) => (
          <Text
            style={[
              styles.tabLabel,
              { color },
              focused && styles.tabLabelFocused,
            ]}
          >
            {children}
          </Text>
        ),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="home" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="Search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="search" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="Orders"
        options={{
          title: 'Orders',
          tabBarBadge: itemCount > 0 ? itemCount : undefined,
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="list-alt" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="(profile)"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="user" color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    elevation: 0,
    shadowOpacity: 0,
    paddingTop: 12,
  },
  tabItem: {
    paddingTop: 6,
    paddingBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 6,
    letterSpacing: 0.2,
  },
  tabLabelFocused: {
    fontWeight: '600',
  },
  badge: {
    backgroundColor: colors.brand,
    color: colors.buttonText,
    fontSize: 11,
    fontWeight: '700',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 34,
  },
})
