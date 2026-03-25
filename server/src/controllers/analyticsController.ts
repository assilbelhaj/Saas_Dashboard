import type { Request, Response } from 'express'
import { AnalyticsDayModel } from '../models/AnalyticsDay.js'
import { ActivityModel } from '../models/Activity.js'
import { generateInsights } from '../services/ai.js'

function pctChange(current: number, prev: number) {
  if (prev === 0) return 0
  return (current - prev) / prev
}

function fmtMonth(d: Date) {
  return d.toLocaleString('en-US', { month: 'short' })
}

export async function getSummary(_req: Request, res: Response) {
  const days = await AnalyticsDayModel.find().sort({ date: 1 }).limit(60).lean()
  const last = days[days.length - 1]
  const prev = days[days.length - 2]

  const totalRevenue = days.reduce((a, d) => a + d.revenue, 0)
  const prevTotalRevenue = days.slice(0, -1).reduce((a, d) => a + d.revenue, 0)

  const { accuracy } = await generateInsights()

  const sparkline = days.slice(-14).map((d) => d.activeUsers)

  res.json({
    kpis: {
      totalRevenue: { value: totalRevenue, change: pctChange(totalRevenue, prevTotalRevenue) },
      activeUsers: { value: last?.activeUsers ?? 0, change: pctChange(last?.activeUsers ?? 0, prev?.activeUsers ?? 0) },
      conversionRate: {
        value: last?.conversionRate ?? 0,
        change: pctChange(last?.conversionRate ?? 0, prev?.conversionRate ?? 0),
      },
      aiAccuracy: { value: accuracy, change: pctChange(accuracy, 0.82) },
    },
    sparklines: { activeUsers: sparkline },
    latestDate: last?.date ?? null,
  })
}

export async function revenueOverTime(_req: Request, res: Response) {
  const days = await AnalyticsDayModel.find().sort({ date: 1 }).limit(30).lean()
  const buckets = 6
  const size = Math.max(1, Math.floor(days.length / buckets))
  const points = Array.from({ length: buckets }, (_, i) => days.slice(i * size, (i + 1) * size))
    .filter((b) => b.length > 0)
    .map((b) => {
      const lastDay = b.at(-1)
      return {
        label: fmtMonth(lastDay?.date ?? new Date()),
        value: b.reduce((a, d) => a + d.revenue, 0),
      }
    })

  res.json({ points })
}

export async function trafficSources(_req: Request, res: Response) {
  const days = await AnalyticsDayModel.find().sort({ date: 1 }).limit(30).lean()
  const totals = days.reduce(
    (acc, d) => {
      acc.direct += d.trafficSources.direct
      acc.organic += d.trafficSources.organic
      acc.referral += d.trafficSources.referral
      acc.social += d.trafficSources.social
      return acc
    },
    { direct: 0, organic: 0, referral: 0, social: 0 },
  )

  res.json({ totals })
}

export async function monthlyActiveUsers(_req: Request, res: Response) {
  const days = await AnalyticsDayModel.find().sort({ date: 1 }).limit(30).lean()
  const avg = days.reduce((a, d) => a + d.activeUsers, 0) / Math.max(1, days.length)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  const currentMonthIndex = new Date(days[days.length - 1]?.date ?? Date.now()).getMonth()
  const thisYear = months.map((m, idx) => {
    const base = avg * (0.75 + idx / 18)
    const value = idx <= currentMonthIndex ? Math.round(base * (0.92 + (idx % 3) * 0.03)) : 0
    return { label: m, value }
  })
  const lastYear = months.map((m, idx) => {
    const base = avg * (0.62 + idx / 20)
    const value = idx <= currentMonthIndex ? Math.round(base * (0.9 + (idx % 4) * 0.02)) : 0
    return { label: m, value }
  })

  res.json({ thisYear, lastYear })
}

export async function userGrowthTrend(_req: Request, res: Response) {
  const days = await AnalyticsDayModel.find().sort({ date: 1 }).limit(30).lean()
  res.json({
    labels: days.map((d) => d.date.toISOString().slice(0, 10)),
    series: {
      newUsers: days.map((d) => d.newUsers),
      returningUsers: days.map((d) => d.returningUsers),
      churnedUsers: days.map((d) => d.churnedUsers),
    },
  })
}

export async function recentActivity(_req: Request, res: Response) {
  const items = await ActivityModel.find().sort({ createdAt: -1 }).limit(20).lean()
  res.json({
    items: items.map((a) => ({
      id: String(a._id),
      actorName: a.actorName,
      actorEmail: a.actorEmail,
      actorAvatarSeed: a.actorAvatarSeed,
      action: a.action,
      createdAt: a.createdAt,
    })),
  })
}
