import type { Request, Response } from 'express'
import { UserModel } from '../models/User.js'

export async function listUsers(_req: Request, res: Response) {
  const users = await UserModel.find().sort({ createdAt: -1 }).limit(50).lean()
  res.json({
    users: users.map((u) => ({
      id: String(u._id),
      name: u.name,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt,
    })),
  })
}

