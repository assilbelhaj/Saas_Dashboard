import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useMemo } from 'react'

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const x = useTransform(mx, [0, 1], [-18, 18])
  const y = useTransform(my, [0, 1], [-14, 14])

  const bg = useMemo(
    () => ({
      background:
        'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.25), transparent 55%), radial-gradient(circle at 80% 30%, rgba(16,185,129,0.14), transparent 55%), radial-gradient(circle at 50% 90%, rgba(244,63,94,0.14), transparent 55%), linear-gradient(180deg, rgba(15,23,42,1) 0%, rgba(2,6,23,1) 100%)',
    }),
    [],
  )

  return (
    <div
      className="relative min-h-[100svh] overflow-hidden bg-navy text-slate-200"
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
        const px = (e.clientX - rect.left) / rect.width
        const py = (e.clientY - rect.top) / rect.height
        mx.set(px)
        my.set(py)
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          ...bg,
          filter: 'saturate(1.08)',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 18, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      />

      <motion.div className="absolute inset-0 opacity-40" style={{ x, y }}>
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -right-24 top-40 h-72 w-72 rounded-full bg-positive/10 blur-3xl" />
        <div className="absolute left-1/3 top-[70%] h-80 w-80 rounded-full bg-alert/10 blur-3xl" />
      </motion.div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl items-center justify-center px-6 py-12">
        {children}
      </div>
    </div>
  )
}

