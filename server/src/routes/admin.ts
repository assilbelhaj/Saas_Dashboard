import { Router } from 'express'
import { listUsers } from '../controllers/adminController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const adminRouter = Router()

adminRouter.get('/users', requireAuth, requireRole('admin'), asyncHandler(listUsers))

