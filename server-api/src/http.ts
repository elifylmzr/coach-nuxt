import type { Response, NextFunction, Request } from 'express'
import type { ApiSuccess, ApiError } from '../../types/index'

export class HttpError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message) }
}

export const send = <T>(res: Response, data: T, status = 200): void => {
  const body: ApiSuccess<T> = { ok: true, data }
  res.status(status).json(body)
}

export const notFound = (what: string): HttpError => new HttpError(404, 'NOT_FOUND', `${what} not found`)

/** Tutarlı hata gövdesi: { ok:false, error:{ code, message, status } } */
export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
  const e = err instanceof HttpError ? err : new HttpError(500, 'INTERNAL', 'Unexpected server error')
  if (!(err instanceof HttpError)) console.error(err)
  const body: ApiError = { ok: false, error: { code: e.code, message: e.message, status: e.status } }
  res.status(e.status).json(body)
}
