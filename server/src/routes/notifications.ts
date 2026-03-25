import { Router } from 'express'
import { listNotifications, markAllRead } from '../controllers/notificationsController.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const notificationsRouter = Router()

notificationsRouter.get('/', requireAuth, asyncHandler(listNotifications))
notificationsRouter.post('/mark-all-read', requireAuth, asyncHandler(markAllRead))

