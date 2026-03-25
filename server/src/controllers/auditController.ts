import type { Request, Response } from 'express'
import { z } from 'zod'
import { ActivityModel } from '../models/Activity.js'

const QuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(20),
  cursor: z.string().optional(),
})

export async function listAudit(req: Request, res: Response) {
  const { limit, cursor } = QuerySchema.parse(req.query)

  const query: Record<string, unknown> = {}
  if (cursor) query._id = { $lt: cursor }

  const items = await ActivityModel.find(query).sort({ _id: -1 }).limit(limit + 1).lean()
  const hasMore = items.length > limit
  const page = items.slice(0, limit)
  const nextCursor = hasMore ? String(page.at(-1)?._id ?? '') : null

  res.json({
    items: page.map((a) => ({
      id: String(a._id),
      actorName: a.actorName,
      actorEmail: a.actorEmail,
      action: a.action,
      createdAt: a.createdAt,
    })),
    nextCursor,
  })
}

