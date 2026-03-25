import { motion } from 'framer-motion'
import { AlertTriangle, Lightbulb, TrendingUp, Zap } from 'lucide-react'
import type { Insight, InsightType } from '../../types'
import { cn } from '../../utils/cn'
import { Button } from '../ui/Button'
import { GlassCard } from '../ui/GlassCard'

function iconFor(type: InsightType) {
  if (type === 'opportunity') return Lightbulb
  if (type === 'warning') return AlertTriangle
  if (type === 'alert') return Zap
  return TrendingUp
}

function borderFor(type: InsightType) {
  if (type === 'opportunity') return 'border-l-positive'
  if (type === 'warning') return 'border-l-yellow-400'
  if (type === 'alert') return 'border-l-alert'
  return 'border-l-accent'
}

export function InsightCard({ insight }: { insight: Insight }) {
  const Icon = iconFor(insight.type)
  const pct = Math.max(0, Math.min(1, insight.confidence))

  return (
    <GlassCard className={cn('border-l-4 p-5', borderFor(insight.type))}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-slate-100">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">{insight.title}</div>
            <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">{insight.description}</div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Confidence</span>
          <span className="font-semibold text-slate-900 dark:text-slate-200">{Math.round(pct * 100)}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-900/5 dark:bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-accent via-positive to-accent"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button variant="secondary">Apply Suggestion</Button>
        <Button variant="ghost">Dismiss</Button>
        <Button variant="ghost">Learn More</Button>
      </div>
    </GlassCard>
  )
}
