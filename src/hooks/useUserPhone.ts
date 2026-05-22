import { useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { formatPhoneDisplay, getUserPhone } from '@/storage/auth'

export function useUserPhone() {
  const [phone, setPhone] = useState<string | null>(null)
  const [displayPhone, setDisplayPhone] = useState('Loading...')

  const refresh = useCallback(async () => {
    const stored = await getUserPhone()
    setPhone(stored)
    setDisplayPhone(formatPhoneDisplay(stored))
  }, [])

  useFocusEffect(
    useCallback(() => {
      refresh()
    }, [refresh]),
  )

  return { phone, displayPhone, refresh }
}
