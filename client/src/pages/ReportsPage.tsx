import { Download, Filter } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { Button } from '../components/ui/Button'
import { Table } from '../components/ui/Table'
import { api } from '../services/api'
import type { RevenuePointsResponse, SummaryResponse } from '../types'
import { apiRevenueOverTime, apiSummary } from '../services/api'

function toCsv(rows: Array<Record<string, string | number>>) {
  const headers = Object.keys(rows[0] ?? {})
  const esc = (v: unknown) => `"${String(v ?? '').replaceAll('"', '""')}"`
  const lines = [
    headers.map(esc).join(','),
    ...rows.map((r) => headers.map((h) => esc(r[h])).join(',')),
  ]
  return lines.join('\n')
}

export function ReportsPage() {
  const [summary, setSummary] = useState<SummaryResponse | null>(null)
  const [revenue, setRevenue] = useState<RevenuePointsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState<'7d' | '30d'>('30d')

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      try {
        const [s, r] = await Promise.all([apiSummary(), apiRevenueOverTime()])
        if (!active) return
        setSummary(s)
        setRevenue(r)
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  const rows = useMemo(() => {
    const points = revenue?.points ?? []
    const slice = range === '7d' ? points.slice(-3) : points
    return slice.map((p) => ({ period: p.label, revenue: `$${p.value.toLocaleString()}` }))
  }, [revenue, range])

  const exportLocalCsv = () => {
    const points = revenue?.points ?? []
    const slice = range === '7d' ? points.slice(-3) : points
    const csv = toCsv(slice.map((p) => ({ period: p.label, revenue: p.value })))
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `revenue-report-${range}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportServerCsv = async () => {
    const res = await api.get(`/reports/revenue.csv?range=${range}`, { responseType: 'blob' })
    const blob = new Blob([res.data], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `revenue-report-${range}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100">Reports</div>
          <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Export data, track KPIs, and share summaries with your team.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            <Filter className="h-4 w-4" />
            <select
              value={range}
              onChange={(e) => setRange(e.target.value as any)}
              className="bg-transparent text-sm outline-none"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
          </div>
          <Button variant="secondary" onClick={exportLocalCsv} type="button">
            <Download className="h-4 w-4" />
            Export CSV (Local)
          </Button>
          <Button onClick={exportServerCsv} type="button">
            <Download className="h-4 w-4" />
            Export CSV (API)
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Revenue</div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {loading || !summary ? '—' : `$${Math.round(summary.kpis.totalRevenue.value).toLocaleString()}`}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Active Users</div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {loading || !summary ? '—' : summary.kpis.activeUsers.value.toLocaleString()}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Conversion Rate</div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {loading || !summary ? '—' : `${(summary.kpis.conversionRate.value * 100).toFixed(2)}%`}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Revenue Snapshot</div>
        <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          High-level buckets used across the dashboard for performance.
        </div>
        <div className="mt-5">
          <Table
            columns={[
              { key: 'period', header: 'Period' },
              { key: 'revenue', header: 'Revenue', className: 'text-right' },
            ]}
            rows={rows.map((r) => ({ ...r, revenue: <div className="text-right font-semibold">{r.revenue}</div> }))}
          />
        </div>
      </GlassCard>
    </div>
  )
}

