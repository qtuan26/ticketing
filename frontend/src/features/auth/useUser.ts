import { useEffect, useState } from 'react'

export type User = { name: string; email: string }
export const LOGIN_URL = '/oauth2/authorization/keycloak'

/** undefined: đang tải, null: chưa đăng nhập */
export function useUser() {
  const [user, setUser] = useState<User | null>()
  useEffect(() => {
    fetch('/api/me').then((r) => (r.ok ? r.json() : null)).then(setUser, () => setUser(null))
  }, [])
  return user
}
