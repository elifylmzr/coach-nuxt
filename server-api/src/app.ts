import express from 'express'
import cors from 'cors'
import { catalog } from './routes/catalog.js'
import { errorHandler, HttpError } from './http.js'

export const createApp = (): express.Express => {
  const app = express()
  const origins = (process.env.CORS_ORIGINS ?? 'http://localhost:3000,http://127.0.0.1:3000').split(',')
  app.use(cors({ origin: origins }))
  app.use(express.json())
  app.use('/api', catalog)
  app.use((_req, _res, next) => next(new HttpError(404, 'NOT_FOUND', 'Endpoint not found')))
  app.use(errorHandler)
  return app
}
