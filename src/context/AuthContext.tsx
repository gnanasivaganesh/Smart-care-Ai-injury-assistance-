import { createContext, useContext, useState, type ReactNode } from 'react'
import * as auth from '../lib/auth'
import type { User } from '../lib/auth'

interface Ctx {
  user: User | null
  signup: (name: string, email: string, pw: string) => Promise<string | null>
  login: (email: string, pw: string) => Promise<string | null>
  logout: () => void
}

const AuthContext = createContext<Ctx | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(auth.currentUser())

  const value: Ctx = {
    user,
    signup: async (n, e, p) => {
      const r = await auth.signup(n, e, p)
      if (r.user) setUser(r.user)
      return r.error ?? null
    },
    login: async (e, p) => {
      const r = await auth.login(e, p)
      if (r.user) setUser(r.user)
      return r.error ?? null
    },
    logout: () => {
      auth.logout()
      setUser(null)
    },
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): Ctx {
  const c = useContext(AuthContext)
  if (!c) throw new Error('useAuth must be used inside AuthProvider')
  return c
}
