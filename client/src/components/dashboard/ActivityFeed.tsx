import { AnimatePresence, motion } from 'framer-motion'
import type { ActivityItem } from '../../types'
import { timeAgo } from '../../utils/time'

function avatar(seed: string) {
  const url = `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(seed)}`
  return url
}

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <div className="max-h-[360px] space-y-2 overflow-auto pr-1">
      <AnimatePresence initial={false}>
        {items.map((a) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <img
              src={avatar(a.actorAvatarSeed)}
              alt={a.actorName}
              className="h-10 w-10 rounded-xl bg-white/5"
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{a.actorName}</div>
              <div className="truncate text-sm text-slate-700 dark:text-slate-300">{a.action}</div>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{timeAgo(a.createdAt)}</div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
