import { AnimatePresence, motion } from 'framer-motion'
import { LogOut, Shield, User } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { cn } from '../../utils/cn'

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map((p) => p[0]?.toUpperCase()).join('')
}

export function UserMenu() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  const badge = useMemo(() => (user?.role === 'admin' ? Shield : User), [user?.role])
  const BadgeIcon = badge

  if (!user) return null

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-3 rounded-xl border px-3 py-2 text-left',
          'border-slate-200/60 bg-white/70 hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10',
        )}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent/40 to-white/5 text-sm font-bold text-white">
          {initials(user.name)}
        </div>
        <div className="hidden min-w-0 md:block">
          <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{user.name}</div>
          <div className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
        </div>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute right-0 top-12 z-40 w-64 rounded-xl2 border border-slate-200/60 bg-white/70 p-2 shadow-[0_12px_40px_rgba(2,6,23,0.18)] backdrop-blur-glass dark:border-white/10 dark:bg-navy/70 dark:shadow-glow"
          >
            <div className="flex items-center gap-2 rounded-xl px-3 py-2">
              <BadgeIcon className="h-4 w-4 text-slate-900 dark:text-slate-200" />
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{user.role.toUpperCase()}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout()
                setOpen(false)
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
