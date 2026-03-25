import { Router } from 'express'
import { exportRevenueCsv } from '../controllers/reportsController.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const reportsRouter = Router()

reportsRouter.get('/revenue.csv', requireAuth, asyncHandler(exportRevenueCsv))

