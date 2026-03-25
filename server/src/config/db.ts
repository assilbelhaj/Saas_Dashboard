import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { env } from './env.js'

let memoryServer: MongoMemoryServer | null = null

export function usingMemoryDb() {
  return memoryServer !== null
}

export async function connectDb() {
  try {
    await mongoose.connect(env.MONGODB_URI)
    return
  } catch {
    if (env.NODE_ENV === 'production') throw new Error('Failed to connect to MongoDB')
  }

  memoryServer = await MongoMemoryServer.create()
  const uri = memoryServer.getUri()
  await mongoose.connect(uri)
}
