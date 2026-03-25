import type { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { env } from '../config/env.js'
import { UserModel } from '../models/User.js'
import { ApiError } from '../middleware/error.js'

const RegisterSchema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(72),
  role: z.enum(['admin', 'user']),
})

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
})

function signToken(user: { id: string; role: 'admin' | 'user' }) {
  return jwt.sign({ role: user.role }, env.JWT_SECRET, { subject: user.id, expiresIn: '7d' })
}

export async function register(req: Request, res: Response) {
  const body = RegisterSchema.parse(req.body)

  const existing = await UserModel.findOne({ email: body.email })
  if (existing) throw new ApiError(409, 'Email already in use')

  const passwordHash = await bcrypt.hash(body.password, 12)
  const user = await UserModel.create({
    name: body.name,
    email: body.email,
    passwordHash,
    role: body.role,
  })

  const token = signToken({ id: String(user._id), role: user.role })

  res.status(201).json({
    token,
    user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
  })
}

export async function login(req: Request, res: Response) {
  const body = LoginSchema.parse(req.body)

  const user = await UserModel.findOne({ email: body.email })
  if (!user) throw new ApiError(401, 'Invalid credentials')

  const ok = await bcrypt.compare(body.password, user.passwordHash)
  if (!ok) throw new ApiError(401, 'Invalid credentials')

  const token = signToken({ id: String(user._id), role: user.role })

  res.json({
    token,
    user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
  })
}

export async function me(req: Request, res: Response) {
  const userId = req.auth?.userId
  if (!userId) throw new ApiError(401, 'Unauthorized')

  const user = await UserModel.findById(userId)
  if (!user) throw new ApiError(401, 'Unauthorized')

  res.json({ user: { id: String(user._id), name: user.name, email: user.email, role: user.role } })
}

