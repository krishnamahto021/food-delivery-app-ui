import AsyncStorage from '@react-native-async-storage/async-storage'

const CART_KEY = 'cart_items'

export type CartItem = {
  restaurantId: string
  name: string
  price: number
  quantity: number
}

export async function getCartItems(): Promise<CartItem[]> {
  const raw = await AsyncStorage.getItem(CART_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw) as CartItem[]
  } catch {
    return []
  }
}

export async function saveCartItems(items: CartItem[]) {
  await AsyncStorage.setItem(CART_KEY, JSON.stringify(items))
}

export async function clearCart() {
  await AsyncStorage.removeItem(CART_KEY)
}

export function getCartItemCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0)
}
