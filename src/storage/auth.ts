import AsyncStorage from '@react-native-async-storage/async-storage'

const VERIFIED_KEY = 'user_verified'

export async function setUserVerified() {
  await AsyncStorage.setItem(VERIFIED_KEY, 'true')
}

export async function getIsVerified() {
  const value = await AsyncStorage.getItem(VERIFIED_KEY)
  return value === 'true'
}

export async function clearLocalStorage() {
  await AsyncStorage.clear()
}
