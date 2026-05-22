import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  clearCart,
  getCartItemCount,
  getCartItems,
  saveCartItems,
  type CartItem,
} from '@/storage/cart'

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  total: number
  isReady: boolean
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => Promise<void>
  removeItem: (restaurantId: string) => Promise<void>
  clear: () => Promise<void>
  refresh: () => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isReady, setIsReady] = useState(false)

  const refresh = useCallback(async () => {
    const stored = await getCartItems()
    setItems(stored)
    setIsReady(true)
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const persist = useCallback(async (next: CartItem[]) => {
    setItems(next)
    await saveCartItems(next)
  }, [])

  const addItem = useCallback(
    async (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
      const next = [...items]
      const existing = next.find((entry) => entry.restaurantId === item.restaurantId)

      if (existing) {
        existing.quantity += quantity
      } else {
        next.push({ ...item, quantity })
      }

      await persist(next)
    },
    [items, persist],
  )

  const removeItem = useCallback(
    async (restaurantId: string) => {
      await persist(items.filter((item) => item.restaurantId !== restaurantId))
    },
    [items, persist],
  )

  const clear = useCallback(async () => {
    await clearCart()
    setItems([])
  }, [])

  const value = useMemo(
    () => ({
      items,
      itemCount: getCartItemCount(items),
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      isReady,
      addItem,
      removeItem,
      clear,
      refresh,
    }),
    [addItem, clear, isReady, items, refresh, removeItem],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
