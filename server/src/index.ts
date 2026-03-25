import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import http from 'http'
import { Server as IOServer } from 'socket.io'
import { connectDb } from './config/db.js'
import { env } from './config/env.js'
import { errorHandler, notFound } from './middleware/error.js'
import { analyticsRouter } from './routes/analytics.js'
import { adminRouter } from './routes/admin.js'
import { alertsRouter } from './routes/alerts.js'
import { auditRouter } from './routes/audit.js'
import { authRouter } from './routes/auth.js'
import { insightsRouter } from './routes/insights.js'
import { notificationsRouter } from './routes/notifications.js'
import { reportsRouter } from './routes/reports.js'
import { ensureSeedData } from './services/seedData.js'
import { initSocket } from './socket.js'

const app = express()

app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  }),
)
app.use(helmet())
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', authRouter)
app.use('/api/analytics', analyticsRouter)
app.use('/api/alerts', alertsRouter)
app.use('/api/audit', auditRouter)
app.use('/api/admin', adminRouter)
app.use('/api/insights', insightsRouter)
app.use('/api/notifications', notificationsRouter)
app.use('/api/reports', reportsRouter)

app.use(notFound)
app.use(errorHandler)

const server = http.createServer(app)
const io = new IOServer(server, {
  cors: { origin: env.CLIENT_ORIGIN, credentials: true },
})

initSocket(io)

await connectDb()
if (env.NODE_ENV !== 'production') {
  await ensureSeedData()
}

server.listen(env.PORT, () => {
  console.log(`API listening on http://localhost:${env.PORT}`)
})
