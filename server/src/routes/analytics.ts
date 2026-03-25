import { Router } from 'express'
import {
  getSummary,
  monthlyActiveUsers,
  recentActivity,
  revenueOverTime,
  trafficSources,
  userGrowthTrend,
} from '../controllers/analyticsController.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const analyticsRouter = Router()

analyticsRouter.get('/summary', requireAuth, asyncHandler(getSummary))
analyticsRouter.get('/revenue', requireAuth, asyncHandler(revenueOverTime))
analyticsRouter.get('/traffic-sources', requireAuth, asyncHandler(trafficSources))
analyticsRouter.get('/monthly-active-users', requireAuth, asyncHandler(monthlyActiveUsers))
analyticsRouter.get('/user-growth', requireAuth, asyncHandler(userGrowthTrend))
analyticsRouter.get('/activity', requireAuth, asyncHandler(recentActivity))

