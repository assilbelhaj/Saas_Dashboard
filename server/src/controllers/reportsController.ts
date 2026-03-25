import type { Request, Response } from 'express'
import { z } from 'zod'
import { AnalyticsDayModel } from '../models/AnalyticsDay.js'

const RangeSchema = z.object({ range: z.enum(['7d', '30d']).default('30d') })

function csvEscape(v: unknown) {
  return `"${String(v ?? '').replaceAll('"', '""')}"`
}

export async function exportRevenueCsv(req: Request, res: Response) {
  const { range } = RangeSchema.parse(req.query)
  const limit = range === '7d' ? 7 : 30

  const days = await AnalyticsDayModel.find().sort({ date: 1 }).limit(limit).lean()

  const lines: string[] = []
  lines.push(['date', 'revenue', 'activeUsers', 'conversionRate'].map(csvEscape).join(','))
  for (const d of days) {
    lines.push(
      [
        d.date.toISOString().slice(0, 10),
        d.revenue,
        d.activeUsers,
        Number((d.conversionRate * 100).toFixed(4)),
      ]
        .map(csvEscape)
        .join(','),
    )
  }

  const csv = lines.join('\n')

  res.setHeader('content-type', 'text/csv; charset=utf-8')
  res.setHeader('content-disposition', `attachment; filename="revenue-${range}.csv"`)
  res.send(csv)
}

