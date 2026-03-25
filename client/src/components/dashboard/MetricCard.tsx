import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { GlassCard } from '../ui/GlassCard'
import { cn } from '../../utils/cn'

export function MetricCard({
  title,
  icon: Icon,
  value,
  change,
  gradient,
  children,
}: {
  title: string
  icon: LucideIcon
  value: React.ReactNode
  change: number
  gradient: string
  children?: React.ReactNode
}) {
  const positive = change >= 0
  const Arrow = positive ? ArrowUpRight : ArrowDownRight

  return (
    <GlassCard className="relative overflow-hidden p-5">
      <div className={cn('absolute inset-0 opacity-60', gradient)} />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-slate-100">
              <Icon className="h-5 w-5" />
            </div>
            <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</div>
          </div>
          <div
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold',
              positive ? 'bg-positive/15 text-positive' : 'bg-alert/15 text-alert',
            )}
          >
            <Arrow className="h-3.5 w-3.5" />
            <span>{Math.abs(change * 100).toFixed(1)}%</span>
          </div>
        </div>
        <div className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">{value}</div>
        {children ? <div className="mt-3">{children}</div> : null}
      </div>
    </GlassCard>
  )
}
