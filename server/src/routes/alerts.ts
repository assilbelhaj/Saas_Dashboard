import { Router } from 'express'
import { anomalies, createRule, listRules } from '../controllers/alertsController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const alertsRouter = Router()

alertsRouter.get('/anomalies', requireAuth, asyncHandler(anomalies))
alertsRouter.get('/rules', requireAuth, asyncHandler(listRules))
alertsRouter.post('/rules', requireAuth, requireRole('admin'), asyncHandler(createRule))

