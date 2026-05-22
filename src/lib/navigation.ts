import type { Href } from 'expo-router'
import { router } from 'expo-router'
import { ROUTES } from '@/constants'

/** Reset navigation stack using Expo Router only (dismissAll + replace). */
export function resetTo(href: Href) {
  if (router.canDismiss()) {
    router.dismissAll()
  }
  router.replace(href)
}

export function resetToMainApp() {
  resetTo(ROUTES.home as Href)
}

export function resetToLogin() {
  resetTo(ROUTES.login as Href)
}
