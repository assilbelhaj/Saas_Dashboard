import { Router } from 'express'
import { getInsights } from '../controllers/insightsController.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const insightsRouter = Router()

insightsRouter.get('/', requireAuth, asyncHandler(getInsights))

