import { Router } from 'express'
import { listAudit } from '../controllers/auditController.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const auditRouter = Router()

auditRouter.get('/', requireAuth, asyncHandler(listAudit))

