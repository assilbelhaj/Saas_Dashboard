import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useToasts } from '../../context/ToastContext'
import { cn } from '../../utils/cn'

const variants = {
  info: 'border-accent/40 bg-white/80 dark:bg-white/5',
  success: 'border-positive/40 bg-white/80 dark:bg-white/5',
  warning: 'border-yellow-400/40 bg-white/80 dark:bg-white/5',
  danger: 'border-alert/40 bg-white/80 dark:bg-white/5',
}

export function Toasts() {
  const { toasts, dismiss } = useToasts()

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] space-y-3">
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -12, x: 12 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -12, x: 18 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={cn(
              'pointer-events-auto rounded-xl border p-4 shadow-[0_12px_40px_rgba(2,6,23,0.18)] backdrop-blur-glass dark:shadow-glow',
              variants[t.variant ?? 'info'],
            )}
          >
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <div className="font-heading text-sm font-semibold text-slate-900 dark:text-slate-100">{t.title}</div>
                {t.message ? <div className="mt-1 text-sm text-slate-700 dark:text-slate-300">{t.message}</div> : null}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
