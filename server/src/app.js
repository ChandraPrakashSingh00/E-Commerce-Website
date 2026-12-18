import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import couponRoutes from './routes/coupons.js'
import orderRoutes from './routes/orders.js'
import productRoutes from './routes/products.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'ok' : 'error',
    database: dbConnected ? 'connected' : 'disconnected',
  })
})

app.use('/api/products', productRoutes)
app.use('/api/coupons', couponRoutes)
app.use('/api/orders', orderRoutes)

// Add new routes above this line.

app.use((req, res) => {
  res.status(404).json({ message: `Not found: ${req.method} ${req.path}` })
})

// Express recognises error handlers by their four arguments, so keep `next`.
app.use((err, req, res, next) => {
  if (err instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(err.errors)
      .filter((e) => !(e instanceof mongoose.Error.ValidationError))
      .map((e) => e.message)
    return res.status(400).json({ message: messages.join('. ') })
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: `Invalid value for ${err.path}` })
  }

  const status = err.status ?? 500
  if (status >= 500) console.error(err)
  res.status(status).json({
    message: status >= 500 ? 'Internal server error' : err.message,
  })
})

export default app
