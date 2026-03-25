import { motion } from 'framer-motion'

export function FullScreenLoader() {
  return (
    <div className="theme-animated min-h-[100svh] bg-light text-slate-900 dark:bg-navy dark:text-slate-200">
      <div className="mx-auto flex min-h-[100svh] max-w-7xl items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-xl2 border border-slate-200/60 bg-white/70 p-6 shadow-[0_12px_40px_rgba(2,6,23,0.18)] backdrop-blur-glass dark:border-white/10 dark:bg-white/5 dark:shadow-glow"
        >
          <div className="h-4 w-24 rounded bg-slate-900/5 dark:bg-white/10" />
          <div className="mt-4 h-9 w-56 rounded bg-slate-900/5 dark:bg-white/10" />
          <div className="mt-2 h-4 w-40 rounded bg-slate-900/5 dark:bg-white/10" />
          <div className="mt-8 space-y-3">
            <div className="h-12 w-full rounded bg-slate-900/5 dark:bg-white/10" />
            <div className="h-12 w-full rounded bg-slate-900/5 dark:bg-white/10" />
            <div className="h-12 w-full rounded bg-slate-900/5 dark:bg-white/10" />
          </div>
          <div className="relative mt-8 h-2 w-full overflow-hidden rounded-full bg-slate-900/5 dark:bg-white/10">
            <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-slate-900/10 to-transparent dark:via-white/20" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
