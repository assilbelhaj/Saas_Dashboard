import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { nanoid } from 'nanoid'
import { z } from 'zod'
import { AlertRuleModel } from '../models/AlertRule.js'
import { AnalyticsDayModel } from '../models/AnalyticsDay.js'

const CreateRuleSchema = z.object({
  name: z.string().min(2).max(80),
  metric: z.enum(['revenue', 'activeUsers', 'conversionRate', 'churnedUsers']),
  condition: z.enum(['gt', 'lt']),
  threshold: z.coerce.number(),
  enabled: z.coerce.boolean().default(true),
})

export async function listRules(_req: Request, res: Response) {
  const rules = await AlertRuleModel.find().sort({ createdAt: -1 }).limit(50).lean()
  res.json({
    rules: rules.map((r) => ({
      id: String(r._id),
      name: r.name,
      metric: r.metric,
      condition: r.condition,
      threshold: r.threshold,
      enabled: r.enabled,
      createdAt: r.createdAt,
    })),
  })
}

export async function createRule(req: Request, res: Response) {
  const body = CreateRuleSchema.parse(req.body)
  const createdBy = req.auth?.userId

  const payload: Record<string, unknown> = { ...body, createdAt: new Date() }
  if (createdBy) payload.createdBy = new mongoose.Types.ObjectId(createdBy)

  const rule = await AlertRuleModel.create(payload)

  res.status(201).json({
    rule: {
      id: String(rule._id),
      name: rule.name,
      metric: rule.metric,
      condition: rule.condition,
      threshold: rule.threshold,
      enabled: rule.enabled,
      createdAt: rule.createdAt,
    },
  })
}

function mean(xs: number[]) {
  if (!xs.length) return 0
  return xs.reduce((a, b) => a + b, 0) / xs.length
}

function std(xs: number[]) {
  if (xs.length < 2) return 0
  const m = mean(xs)
  const v = xs.reduce((a, x) => a + (x - m) * (x - m), 0) / (xs.length - 1)
  return Math.sqrt(v)
}

export async function anomalies(_req: Request, res: Response) {
  const days = await AnalyticsDayModel.find().sort({ date: 1 }).limit(30).lean()
  const metrics = ['revenue', 'activeUsers', 'conversionRate', 'churnedUsers'] as const

  const anomalies: Array<{
    id: string
    metric: (typeof metrics)[number]
    date: string
    value: number
    z: number
    severity: 'warning' | 'alert'
  }> = []

  for (const metric of metrics) {
    const values = days.map((d) => {
      const v = d[metric]
      return typeof v === 'number' ? v : 0
    })
    const m = mean(values)
    const s = std(values)
    if (s === 0) continue

    for (let i = 0; i < days.length; i++) {
      const day = days[i]
      if (!day) continue
      const v = values[i] ?? 0
      const zScore = (v - m) / s
      const abs = Math.abs(zScore)
      if (abs < 2.2) continue
      anomalies.push({
        id: `${metric}-${nanoid(6)}`,
        metric,
        date: day.date.toISOString(),
        value: metric === 'conversionRate' ? Number((v * 100).toFixed(3)) : Math.round(v),
        z: zScore,
        severity: abs >= 2.8 ? 'alert' : 'warning',
      })
    }
  }

  anomalies.sort((a, b) => (a.date < b.date ? 1 : -1))
  res.json({ anomalies: anomalies.slice(0, 20) })
}
