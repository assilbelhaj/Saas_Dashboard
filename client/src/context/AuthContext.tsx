import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { apiLogin, apiMe, apiRegister, setAuthToken } from '../services/api'
import type { Role, User } from '../types'

type AuthState = {
  token: string | null
  user: User | null
  ready: boolean
}

type AuthContextValue = AuthState & {
  login: (payload: { email: string; password: string }) => Promise<void>
  register: (payload: { name: string; email: string; password: string; role: Role }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'saas.token'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    const token = localStorage.getItem(STORAGE_KEY)
    return { token, user: null, ready: false }
  })

  useEffect(() => {
    setAuthToken(state.token)
  }, [state.token])

  useEffect(() => {
    let active = true
    ;(async () => {
      if (!state.token) {
        if (active) setState((s) => ({ ...s, ready: true }))
        return
      }
      try {
        const data = await apiMe()
        if (active) setState((s) => ({ ...s, user: data.user, ready: true }))
      } catch {
        localStorage.removeItem(STORAGE_KEY)
        if (active) setState({ token: null, user: null, ready: true })
      }
    })()
    return () => {
      active = false
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      login: async (payload) => {
        const data = await apiLogin(payload)
        localStorage.setItem(STORAGE_KEY, data.token)
        setState({ token: data.token, user: data.user, ready: true })
      },
      register: async (payload) => {
        const data = await apiRegister(payload)
        localStorage.setItem(STORAGE_KEY, data.token)
        setState({ token: data.token, user: data.user, ready: true })
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEY)
        setState({ token: null, user: null, ready: true })
      },
    }),
    [state],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('AuthProvider is missing')
  return ctx
}

