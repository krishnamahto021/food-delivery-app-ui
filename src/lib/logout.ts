import type { Href } from 'expo-router'
import { clearCart } from '@/storage/cart'
import { clearLocalStorage } from '@/storage/auth'
import { resetToLogin } from '@/lib/navigation'
import { ROUTES } from '@/constants'

export const LOGOUT_REDIRECT = ROUTES.login as Href

export async function logout(): Promise<void> {
  await clearLocalStorage()
  await clearCart()
  resetToLogin()
}
