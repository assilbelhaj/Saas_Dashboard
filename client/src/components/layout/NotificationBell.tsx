import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Brain, CircleDot, Cog, User } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNotifications } from '../../context/NotificationsContext'
import { cn } from '../../utils/cn'
import { timeAgo } from '../../utils/time'

function iconFor(category: 'system' | 'ai' | 'activity') {
  if (category === 'ai') return Brain
  if (category === 'activity') return User
  return Cog
}

export function NotificationBell() {
  const { unreadCount, items, markAllRead } = useNotifications()
  const [open, setOpen] = useState(false)

  const unread = useMemo(() => items.filter((i) => !i.isRead), [items])

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'relative inline-flex h-10 w-10 items-center justify-center rounded-xl border',
          'border-slate-200/60 bg-white/70 text-slate-900 hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10',
        )}
        aria-label="Notifications"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 ? (
          <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-alert px-1 text-[11px] font-semibold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        ) : null}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute right-0 top-12 z-40 w-[380px] max-w-[calc(100vw-2rem)] rounded-xl2 border border-slate-200/60 bg-white/70 p-3 shadow-[0_12px_40px_rgba(2,6,23,0.18)] backdrop-blur-glass dark:border-white/10 dark:bg-navy/70 dark:shadow-glow"
          >
            <div className="flex items-center justify-between gap-3 px-2 pb-2">
              <div className="font-heading text-sm font-semibold text-slate-900 dark:text-slate-100">Notifications</div>
              <button
                type="button"
                onClick={() => markAllRead().then(() => setOpen(false))}
                className="rounded-lg px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-slate-100"
              >
                Mark all as read
              </button>
            </div>

            <div className="max-h-[360px] space-y-2 overflow-auto pr-1">
              {(unread.length ? unread : items).slice(0, 12).map((n) => {
                const Icon = iconFor(n.category)
                return (
                  <div
                    key={n.id}
                    className={cn(
                      'group flex gap-3 rounded-xl border p-3',
                      n.isRead
                        ? 'border-slate-200/60 bg-white/70 dark:border-white/5 dark:bg-white/[0.03]'
                        : 'border-accent/30 bg-white/80 dark:border-accent/20 dark:bg-white/[0.05]',
                    )}
                  >
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/5 text-slate-900 dark:bg-white/5 dark:text-slate-200">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{n.title}</div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          {!n.isRead ? <CircleDot className="h-3.5 w-3.5 text-accent" /> : null}
                          <span>{timeAgo(n.createdAt)}</span>
                        </div>
                      </div>
                      <div className="mt-1 text-sm text-slate-700 dark:text-slate-300">{n.message}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
