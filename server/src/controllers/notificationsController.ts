import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { NotificationModel } from '../models/Notification.js'

export async function listNotifications(req: Request, res: Response) {
  const userId = req.auth?.userId
  const userObjectId = userId ? new mongoose.Types.ObjectId(userId) : null

  const items = await NotificationModel.find().sort({ createdAt: -1 }).limit(25).lean()

  const mapped = items.map((n) => {
    const isRead = userObjectId ? n.readBy.some((id) => String(id) === String(userObjectId)) : false
    return {
      id: String(n._id),
      category: n.category,
      title: n.title,
      message: n.message,
      createdAt: n.createdAt,
      isRead,
    }
  })

  const unreadCount = mapped.reduce((a, n) => a + (n.isRead ? 0 : 1), 0)

  res.json({ items: mapped, unreadCount })
}

export async function markAllRead(req: Request, res: Response) {
  const userId = req.auth?.userId
  if (!userId) {
    res.status(401).json({ message: 'Unauthorized' })
    return
  }

  const userObjectId = new mongoose.Types.ObjectId(userId)
  await NotificationModel.updateMany({}, { $addToSet: { readBy: userObjectId } })
  res.json({ ok: true })
}
