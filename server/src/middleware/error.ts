import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'

export class ApiError extends Error {
  status: number
  details?: unknown

  constructor(status: number, message: string, details?: unknown) {
    super(message)
    this.status = status
    this.details = details
  }
}

export function notFound(_req: Request, res: Response) {
  res.status(404).json({ message: 'Not Found' })
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation error',
      details: err.flatten(),
    })
  }

  const apiErr = err instanceof ApiError ? err : null

  const status = apiErr?.status ?? 500
  const message = apiErr?.message ?? 'Internal Server Error'
  const details = apiErr?.details

  res.status(status).json({ message, ...(details ? { details } : {}) })
}
