import FontAwesome from '@expo/vector-icons/FontAwesome'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { LogoutButton } from '@/components/profile/LogoutButton'
import { useSafePadding } from '@/components/ui/SafeScreen'
import { userProfile } from '@/data'
import { useUserPhone } from '@/hooks/useUserPhone'
import { colors } from '@/theme/colors'

const DRAWER_ITEMS = [
  { name: 'MyOrders', label: 'My Orders', icon: 'list-alt' },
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
  const { displayPhone } = useUserPhone()
  const safePadding = useSafePadding(['top', 'bottom', 'left', 'right'])
  const initial = userProfile.name.charAt(0).toUpperCase()

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, safePadding]}
    >
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <Text style={styles.userName}>{userProfile.name}</Text>
        <Text style={styles.headerPhone}>{displayPhone}</Text>
      </View>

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
    paddingTop: 8,
    paddingBottom: 16,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
    marginBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.brandMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.brand,
    marginBottom: 10,
  },
  avatarText: {
    color: colors.brandLight,
    fontSize: 28,
    fontWeight: '800',
  },
  userName: {
    color: colors.foreground,
    fontSize: 18,
    fontWeight: '700',
  },
  headerPhone: {
    color: colors.foregroundMuted,
    fontSize: 13,
    marginTop: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginHorizontal: 8,
    borderRadius: 12,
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
