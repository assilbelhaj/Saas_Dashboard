import { Brain } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { InsightCard } from '../components/insights/InsightCard'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { apiInsights } from '../services/api'
import type { InsightsResponse } from '../types'

export function AiInsightsPage() {
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [data, setData] = useState<InsightsResponse | null>(null)

  const load = async () => {
    const x = await apiInsights()
    setData(x)
  }

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        await load()
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  if (loading || !data) {
    return (
      <GlassCard hover={false} className="p-6">
        <div className="h-4 w-48 rounded bg-white/10" />
        <div className="mt-3 h-9 w-72 rounded bg-white/10" />
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-40 rounded-xl bg-white/10" />
          ))}
        </div>
      </GlassCard>
    )
  }

  return (
    <div className="space-y-6">
      <GlassCard hover={false} className="p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-2">
              <div className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100">🤖 AI-Powered Insights</div>
              <div className="flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/70 px-2 py-1 dark:border-white/10 dark:bg-white/5">
                <motion.span
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-positive"
                />
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-200">Live Analysis</span>
              </div>
            </div>
            <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Smart recommendations based on recent trends across revenue, growth, and retention.
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-slate-200/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              Accuracy: <span className="font-semibold">{Math.round(data.accuracy * 100)}%</span>
            </div>
            <Button
              loading={refreshing}
              onClick={async () => {
                setRefreshing(true)
                try {
                  await load()
                } finally {
                  setRefreshing(false)
                }
              }}
            >
              <Brain className={refreshing ? 'h-4 w-4 animate-spin' : 'h-4 w-4'} />
              Generate New Insights
            </Button>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {data.insights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>
    </div>
  )
}
