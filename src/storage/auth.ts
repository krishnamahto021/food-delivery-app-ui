import AsyncStorage from '@react-native-async-storage/async-storage'

const VERIFIED_KEY = 'user_verified'
const PHONE_KEY = 'user_phone'

export async function setUserVerified() {
  await AsyncStorage.setItem(VERIFIED_KEY, 'true')
}

export async function getIsVerified() {
  const value = await AsyncStorage.getItem(VERIFIED_KEY)
  return value === 'true'
}

export async function setUserPhone(phone: string) {
  await AsyncStorage.setItem(PHONE_KEY, phone)
}

export async function getUserPhone() {
  return AsyncStorage.getItem(PHONE_KEY)
}

export function formatPhoneDisplay(phone: string | null | undefined) {
  if (!phone) return 'Not set'
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10) return `+91 ${digits}`
  return phone
}

export async function clearLocalStorage() {
  await AsyncStorage.clear()
}
