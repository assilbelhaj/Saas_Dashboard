import type { Request, Response } from 'express'
import { generateInsights } from '../services/ai.js'

export async function getInsights(_req: Request, res: Response) {
  const result = await generateInsights()
  res.json(result)
}

