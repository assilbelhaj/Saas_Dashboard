import { motion } from 'framer-motion'

export function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="w-full max-w-md rounded-xl2 border border-white/10 bg-white/[0.06] p-6 shadow-glow backdrop-blur-glass md:p-8"
    >
      <div className="font-heading text-2xl font-bold text-slate-100">{title}</div>
      <div className="mt-2 text-sm text-slate-300">{subtitle}</div>
      <div className="mt-8">{children}</div>
    </motion.div>
  )
}

