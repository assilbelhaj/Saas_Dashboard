import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config()

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  MONGODB_URI: z.string().optional(),
  JWT_SECRET: z.string().optional(),
  CLIENT_ORIGIN: z.string().min(1).default('http://localhost:5173'),
})

const parsed = EnvSchema.parse(process.env)

export const env = {
  ...parsed,
  MONGODB_URI:
    parsed.MONGODB_URI ??
    (parsed.NODE_ENV === 'production' ? '' : 'mongodb://127.0.0.1:27017/saas_analytics'),
  JWT_SECRET:
    parsed.JWT_SECRET ??
    (parsed.NODE_ENV === 'production' ? '' : 'dev-only-change-me-to-a-strong-random-string-32-chars'),
} as const

if (env.NODE_ENV === 'production') {
  if (!env.MONGODB_URI) throw new Error('Missing MONGODB_URI')
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) throw new Error('Missing JWT_SECRET')
}
