import { Drawer } from 'expo-router/drawer'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ProfileDrawerContent } from '@/components/profile/ProfileDrawerContent'
import { colors } from '@/theme/colors'

export default function ProfileDrawerLayout() {
  const insets = useSafeAreaInsets()

  return (
    <Drawer
      drawerContent={(props) => (
        <ProfileDrawerContent
          navigation={props.navigation}
          state={props.state}
        />
      )}
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.surface },
        headerStatusBarHeight: insets.top,
        headerTintColor: colors.foreground,
        headerTitleStyle: { color: colors.foreground, fontWeight: '600' },
        drawerStyle: {
          backgroundColor: colors.surface,
          width: 300,
        },
        drawerType: 'front',
        overlayColor: 'rgba(0, 0, 0, 0.55)',
        drawerActiveTintColor: colors.brand,
        drawerInactiveTintColor: colors.foregroundMuted,
        drawerActiveBackgroundColor: 'rgba(255, 125, 12, 0.12)',
        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: '500',
          marginLeft: -8,
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: 'Profile',
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="MyOrders"
        options={{
          title: 'My Orders',
          drawerLabel: 'My Orders',
        }}
      />
      <Drawer.Screen
        name="Settings"
        options={{
          title: 'Settings',
          drawerLabel: 'Settings',
        }}
      />
      <Drawer.Screen
        name="Help"
        options={{
          title: 'Help',
          drawerLabel: 'Help',
        }}
      />
    </Drawer>
  )
}
