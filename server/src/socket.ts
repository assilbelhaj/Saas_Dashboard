import type { Server as IOServer } from 'socket.io'
import { NotificationModel } from './models/Notification.js'

const samples = [
  { category: 'system', title: 'System Check', message: 'All services are operating normally.' },
  { category: 'ai', title: 'AI Alert', message: 'Churn risk increased for the last 24 hours.' },
  { category: 'activity', title: 'User Activity', message: 'A new user signed up from Organic traffic.' },
] as const

export function initSocket(io: IOServer) {
  io.on('connection', (socket) => {
    socket.emit('connected', { ok: true })
  })

  setInterval(async () => {
    const sample = samples[Math.floor(Math.random() * samples.length)]
    const doc = await NotificationModel.create({ ...sample, createdAt: new Date(), readBy: [] })
    io.emit('notification:new', {
      id: String(doc._id),
      category: doc.category,
      title: doc.title,
      message: doc.message,
      createdAt: doc.createdAt,
    })
  }, 30_000)
}

