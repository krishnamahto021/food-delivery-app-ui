import FontAwesome from '@expo/vector-icons/FontAwesome'
import { Drawer } from 'expo-router/drawer'
import type { ColorValue } from 'react-native'
import { ProfileDrawerContent } from '@/components/profile/ProfileDrawerContent'
import { colors } from '@/theme/colors'

type DrawerIconName = 'user' | 'cog' | 'question-circle'

function DrawerIcon({
  name,
  color,
  size,
}: {
  name: DrawerIconName
  color: ColorValue
  size: number
}) {
  return <FontAwesome name={name} size={size} color={color} />
}

export default function ProfileDrawerLayout() {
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
        headerTintColor: colors.foreground,
        headerTitleStyle: { color: colors.foreground, fontWeight: '600' },
        drawerStyle: {
          backgroundColor: colors.surface,
          width: 280,
        },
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
          drawerLabel: 'Profile',
          drawerIcon: ({ color, size }) => (
            <DrawerIcon name="user" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        options={{
          title: 'Settings',
          drawerLabel: 'Settings',
          drawerIcon: ({ color, size }) => (
            <DrawerIcon name="cog" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="Help"
        options={{
          title: 'Help',
          drawerLabel: 'Help',
          drawerIcon: ({ color, size }) => (
            <DrawerIcon name="question-circle" color={color} size={size} />
          ),
        }}
      />
    </Drawer>
  )
}
