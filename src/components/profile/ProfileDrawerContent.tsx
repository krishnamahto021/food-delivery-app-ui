import FontAwesome from '@expo/vector-icons/FontAwesome'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { LogoutButton } from '@/components/profile/LogoutButton'
import { colors } from '@/theme/colors'

const DRAWER_ITEMS = [
  { name: 'index', label: 'Profile', icon: 'user' },
  { name: 'Settings', label: 'Settings', icon: 'cog' },
  { name: 'Help', label: 'Help', icon: 'question-circle' },
] as const

type ProfileDrawerContentProps = {
  navigation: {
    navigate: (name: string) => void
    closeDrawer: () => void
  }
  state: {
    index: number
    routes: { name: string }[]
  }
}

export function ProfileDrawerContent({
  navigation,
  state,
}: ProfileDrawerContentProps) {
  const activeRoute = state.routes[state.index]?.name

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      {DRAWER_ITEMS.map((item) => {
        const active = activeRoute === item.name
        return (
          <Pressable
            key={item.name}
            onPress={() => navigation.navigate(item.name)}
            style={[styles.item, active && styles.itemActive]}
          >
            <FontAwesome
              name={item.icon}
              size={22}
              color={active ? colors.brand : colors.foregroundMuted}
            />
            <Text style={[styles.label, active && styles.labelActive]}>
              {item.label}
            </Text>
          </Pressable>
        )
      })}
      <View style={styles.footer}>
        <LogoutButton
          variant="drawer"
          onLogout={() => navigation.closeDrawer()}
        />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    flexGrow: 1,
    paddingTop: 12,
    paddingBottom: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginHorizontal: 8,
    borderRadius: 10,
  },
  itemActive: {
    backgroundColor: 'rgba(255, 125, 12, 0.12)',
  },
  label: {
    color: colors.foregroundMuted,
    fontSize: 15,
    fontWeight: '500',
  },
  labelActive: {
    color: colors.brand,
    fontWeight: '600',
  },
  footer: {
    marginTop: 'auto',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
})
