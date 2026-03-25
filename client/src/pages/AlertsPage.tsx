import { AlertTriangle, Bell, Plus, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { Button } from '../components/ui/Button'
import { Table } from '../components/ui/Table'
import { api } from '../services/api'
import { cn } from '../utils/cn'
import { timeAgo } from '../utils/time'

type AlertRule = {
  id: string
  name: string
  metric: 'revenue' | 'activeUsers' | 'conversionRate' | 'churnedUsers'
  condition: 'gt' | 'lt'
  threshold: number
  enabled: boolean
  createdAt: string
}

type Anomaly = {
  id: string
  metric: AlertRule['metric']
  date: string
  value: number
  z: number
  severity: 'warning' | 'alert'
}

export function AlertsPage() {
  const [rules, setRules] = useState<AlertRule[]>([])
  const [anomalies, setAnomalies] = useState<Anomaly[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    const [r, a] = await Promise.all([
      api.get<{ rules: AlertRule[] }>('/alerts/rules'),
      api.get<{ anomalies: Anomaly[] }>('/alerts/anomalies'),
    ])
    setRules(r.data.rules)
    setAnomalies(a.data.anomalies)
  }

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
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

  const createQuickRule = async () => {
    await api.post('/alerts/rules', {
      name: 'Revenue spike',
      metric: 'revenue',
      condition: 'gt',
      threshold: 70000,
      enabled: true,
    })
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100">Alerts</div>
          <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Define alert rules and monitor anomalies across key metrics.
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" onClick={createQuickRule}>
            <Plus className="h-4 w-4" />
            Create Rule
          </Button>
          <Button variant="secondary" type="button" onClick={() => load()}>
            Refresh
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Bell className="h-4 w-4" />
            Active rules
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {loading ? '—' : rules.filter((r) => r.enabled).length}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Sparkles className="h-4 w-4" />
            Anomalies (30d)
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {loading ? '—' : anomalies.length}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <AlertTriangle className="h-4 w-4" />
            Alerts
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {loading ? '—' : anomalies.filter((a) => a.severity === 'alert').length}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GlassCard className="p-6">
          <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Alert Rules</div>
          <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">Stored server-side (admin recommended).</div>
          <div className="mt-5">
            <Table
              columns={[
                { key: 'name', header: 'Name' },
                { key: 'metric', header: 'Metric' },
                { key: 'threshold', header: 'Threshold', className: 'text-right' },
              ]}
              rows={(rules.length ? rules : loading ? Array.from({ length: 4 }).map((_, i) => ({ id: String(i), name: '—', metric: 'revenue' as const, condition: 'gt' as const, threshold: 0, enabled: true, createdAt: new Date().toISOString() })) : []).map((r) => ({
                name: (
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{r.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {r.enabled ? 'Enabled' : 'Disabled'} • {r.condition.toUpperCase()}
                    </div>
                  </div>
                ),
                metric: <div className="font-semibold text-slate-700 dark:text-slate-300">{r.metric}</div>,
                threshold: <div className="text-right font-semibold">{r.threshold.toLocaleString()}</div>,
              }))}
            />
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Anomaly Detection</div>
          <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Z-score based detection from recent analytics (mock AI-style).
          </div>
          <div className="mt-5 space-y-3">
            {(anomalies.length ? anomalies : loading ? [] : []).slice(0, 8).map((a) => (
              <div
                key={a.id}
                className={cn(
                  'flex items-center justify-between gap-4 rounded-xl border px-4 py-3',
                  a.severity === 'alert'
                    ? 'border-alert/30 bg-alert/5'
                    : 'border-yellow-400/30 bg-yellow-400/5',
                )}
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">{a.metric}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">{new Date(a.date).toDateString()}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">{a.value.toLocaleString()}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    z={a.z.toFixed(2)} • {timeAgo(a.date)}
                  </div>
                </div>
              </div>
            ))}
            {!loading && anomalies.length === 0 ? (
              <div className="rounded-xl border border-slate-200/60 bg-white/70 p-4 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                No anomalies detected in the current window.
              </div>
            ) : null}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

