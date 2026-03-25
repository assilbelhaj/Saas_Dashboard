import { createContext, useContext, useMemo, useState } from 'react'

export type Toast = {
  id: string
  title: string
  message?: string
  variant?: 'info' | 'success' | 'warning' | 'danger'
}

type ToastContextValue = {
  toasts: Toast[]
  push: (t: Omit<Toast, 'id'>) => void
  dismiss: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const value = useMemo<ToastContextValue>(
    () => ({
      toasts,
      push: (t) => {
        const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
        setToasts((prev) => [{ id, ...t }, ...prev].slice(0, 4))
        window.setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 4200)
      },
      dismiss: (id) => setToasts((prev) => prev.filter((t) => t.id !== id)),
    }),
    [toasts],
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export function useToasts() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('ToastProvider is missing')
  return ctx
}

