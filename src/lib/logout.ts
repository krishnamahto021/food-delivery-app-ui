import type { Href } from 'expo-router'
import { clearLocalStorage } from '@/storage/auth'

export const LOGOUT_REDIRECT = '/(onboarding)' as Href

export async function logout(): Promise<void> {
  await clearLocalStorage()
}
