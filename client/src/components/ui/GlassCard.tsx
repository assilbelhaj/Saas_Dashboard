import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.01 } : undefined}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={cn(
        'rounded-xl2 border shadow-[0_10px_30px_rgba(2,6,23,0.20)] backdrop-blur-glass',
        'border-slate-200/60 bg-white/70 hover:border-slate-200/80',
        'dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_10px_30px_rgba(2,6,23,0.35)] dark:hover:border-white/15 dark:hover:shadow-glow',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
