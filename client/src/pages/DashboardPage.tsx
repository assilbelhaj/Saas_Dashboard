import { Activity, DollarSign, LineChart, Target } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { ActivityFeed } from '../components/dashboard/ActivityFeed'
import { CircularProgress } from '../components/dashboard/CircularProgress'
import { DashboardSkeleton } from '../components/dashboard/DashboardSkeleton'
import { MetricCard } from '../components/dashboard/MetricCard'
import { MonthlyActiveUsersBar } from '../components/charts/MonthlyActiveUsersBar'
import { RevenueAreaChart } from '../components/charts/RevenueAreaChart'
import { Sparkline } from '../components/charts/Sparkline'
import { TrafficDoughnutChart } from '../components/charts/TrafficDoughnutChart'
import { UserGrowthLine } from '../components/charts/UserGrowthLine'
import { AnimatedNumber } from '../components/ui/AnimatedNumber'
import { GlassCard } from '../components/ui/GlassCard'
import { useAuth } from '../context/AuthContext'
import {
  apiActivity,
  apiMonthlyActiveUsers,
  apiRevenueOverTime,
  apiSummary,
  apiTrafficSources,
  apiUserGrowth,
} from '../services/api'
import type {
  ActivityResponse,
  MonthlyActiveUsersResponse,
  RevenuePointsResponse,
  SummaryResponse,
  TrafficSourcesResponse,
  UserGrowthResponse,
} from '../types'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export function DashboardPage() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState<SummaryResponse | null>(null)
  const [revenue, setRevenue] = useState<RevenuePointsResponse | null>(null)
  const [traffic, setTraffic] = useState<TrafficSourcesResponse | null>(null)
  const [monthly, setMonthly] = useState<MonthlyActiveUsersResponse | null>(null)
  const [growth, setGrowth] = useState<UserGrowthResponse | null>(null)
  const [activity, setActivity] = useState<ActivityResponse | null>(null)

  const dateLabel = useMemo(
    () =>
      new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }),
    [],
  )

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      try {
        const [s, r, t, m, g, a] = await Promise.all([
          apiSummary(),
          apiRevenueOverTime(),
          apiTrafficSources(),
          apiMonthlyActiveUsers(),
          apiUserGrowth(),
          apiActivity(),
        ])
        if (!active) return
        setSummary(s)
        setRevenue(r)
        setTraffic(t)
        setMonthly(m)
        setGrowth(g)
        setActivity(a)
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  if (loading || !summary || !revenue || !traffic || !monthly || !growth || !activity) {
    return <DashboardSkeleton />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <div className="text-sm text-slate-500 dark:text-slate-400">{dateLabel}</div>
          <div className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {greeting()}, {user?.name ?? 'there'} <span className="opacity-90">👋</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-slate-200/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            Live data
          </div>
          <div className="rounded-xl border border-slate-200/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            Role: <span className="font-semibold">{user?.role ?? 'user'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          icon={DollarSign}
          value={<AnimatedNumber value={summary.kpis.totalRevenue.value} format={(n) => `$${Math.round(n).toLocaleString()}`} />}
          change={summary.kpis.totalRevenue.change}
          gradient="bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.20),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.16),transparent_55%)]"
        />

        <MetricCard
          title="Active Users"
          icon={Activity}
          value={<AnimatedNumber value={summary.kpis.activeUsers.value} />}
          change={summary.kpis.activeUsers.change}
          gradient="bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.07),transparent_55%)]"
        >
          <div className="h-12">
            <Sparkline values={summary.sparklines.activeUsers} />
          </div>
        </MetricCard>

        <MetricCard
          title="Conversion Rate"
          icon={Target}
          value={<AnimatedNumber value={summary.kpis.conversionRate.value * 100} format={(n) => `${n.toFixed(2)}%`} />}
          change={summary.kpis.conversionRate.change}
          gradient="bg-[radial-gradient(circle_at_25%_25%,rgba(16,185,129,0.18),transparent_55%),radial-gradient(circle_at_75%_30%,rgba(59,130,246,0.14),transparent_55%)]"
        >
          <CircularProgress value={summary.kpis.conversionRate.value} label="Goal completion" colorClass="stroke-positive" />
        </MetricCard>

        <MetricCard
          title="AI Predictions Accuracy"
          icon={LineChart}
          value={<AnimatedNumber value={summary.kpis.aiAccuracy.value * 100} format={(n) => `${n.toFixed(0)}%`} />}
          change={summary.kpis.aiAccuracy.change}
          gradient="bg-[radial-gradient(circle_at_20%_20%,rgba(244,63,94,0.16),transparent_55%),radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.18),transparent_55%)]"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <GlassCard className="lg:col-span-3">
          <div className="flex items-center justify-between gap-3 p-5">
            <div>
              <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Revenue Over Time</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">6-month view (aggregated)</div>
            </div>
          </div>
          <div className="h-72 px-5 pb-5">
            <RevenueAreaChart labels={revenue.points.map((p) => p.label)} values={revenue.points.map((p) => p.value)} />
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <div className="p-5">
            <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Traffic Sources</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Last 30 days</div>
          </div>
          <div className="h-72 px-5 pb-5">
            <TrafficDoughnutChart totals={traffic.totals} />
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard>
          <div className="p-5">
            <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Monthly Active Users</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">This year vs last year</div>
          </div>
          <div className="h-64 px-5 pb-5">
            <MonthlyActiveUsersBar thisYear={monthly.thisYear} lastYear={monthly.lastYear} />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-5">
            <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">User Growth Trend</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">New vs returning vs churned</div>
          </div>
          <div className="h-64 px-5 pb-5">
            <UserGrowthLine labels={growth.labels.slice(-14)} series={{
              newUsers: growth.series.newUsers.slice(-14),
              returningUsers: growth.series.returningUsers.slice(-14),
              churnedUsers: growth.series.churnedUsers.slice(-14),
            }} />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-5">
            <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Recent Activity</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Team events and actions</div>
            <div className="mt-4">
              <ActivityFeed items={activity.items} />
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
