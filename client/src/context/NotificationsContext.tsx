import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { NotificationItem, NotificationsResponse } from '../types'
import { apiMarkAllRead, apiNotifications } from '../services/api'
import { createSocket } from '../services/socket'
import { useAuth } from './AuthContext'
import { useToasts } from './ToastContext'

type NotificationsContextValue = {
  items: NotificationItem[]
  unreadCount: number
  refresh: () => Promise<void>
  markAllRead: () => Promise<void>
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null)

export function NotificationsProvider({ children }: { children: React.ReactNode }) {
  const { token, ready } = useAuth()
  const { push } = useToasts()
  const [items, setItems] = useState<NotificationItem[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const socketRef = useRef<ReturnType<typeof createSocket> | null>(null)

  const refresh = async () => {
    const data: NotificationsResponse = await apiNotifications()
    setItems(data.items)
    setUnreadCount(data.unreadCount)
  }

  const markAllRead = async () => {
    await apiMarkAllRead()
    await refresh()
  }

  useEffect(() => {
    if (!ready || !token) return
    refresh().catch(() => {})
  }, [ready, token])

  useEffect(() => {
    if (!ready || !token) return
    const socket = socketRef.current ?? createSocket()
    socketRef.current = socket

    if (!socket.connected) socket.connect()

    const onNew = (n: Omit<NotificationItem, 'isRead'>) => {
      setItems((prev) => [{ ...n, isRead: false }, ...prev].slice(0, 25))
      setUnreadCount((c) => c + 1)
      push({
        title: n.title,
        message: n.message,
        variant: n.category === 'ai' ? 'danger' : n.category === 'system' ? 'info' : 'success',
      })
    }

    socket.on('notification:new', onNew)

    return () => {
      socket.off('notification:new', onNew)
    }
  }, [ready, token, push])

  const value = useMemo<NotificationsContextValue>(
    () => ({ items, unreadCount, refresh, markAllRead }),
    [items, unreadCount],
  )

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext)
  if (!ctx) throw new Error('NotificationsProvider is missing')
  return ctx
}

