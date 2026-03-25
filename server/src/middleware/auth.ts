import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

type JwtPayload = {
  sub: string
  role: 'admin' | 'user'
  iat: number
  exp: number
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.header('authorization')
  if (!header?.toLowerCase().startsWith('bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const token = header.slice('bearer '.length).trim()

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as JwtPayload
    req.auth = { userId: payload.sub, role: payload.role }
    next()
  } catch {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}

export function requireRole(role: 'admin' | 'user') {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.auth) return res.status(401).json({ message: 'Unauthorized' })
    if (req.auth.role !== role) return res.status(403).json({ message: 'Forbidden' })
    next()
  }
}

