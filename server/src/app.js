import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import couponRoutes from './routes/coupons.js'
import orderRoutes from './routes/orders.js'
import productRoutes from './routes/products.js'

const app = express()

// On Vercel the website and the API share one address, so CLIENT_URL is not
// needed there and no other website may call the API.
app.use(cors({ origin: process.env.CLIENT_URL ?? false }))
app.use(express.json())

// server.js connects before it starts. Vercel does not run server.js: it sends
// requests straight to this app, so the first one connects.
app.use(async (req, res, next) => {
  try {
    await connectDB()
  } catch (err) {
    console.error(`MongoDB connection failed: ${err.message}`)
    return res
      .status(503)
      .json({ message: 'The store is not available right now. Please try again.' })
  }
  next()
})

app.get('/api/health', async (req, res) => {
  // Ask the database itself. After a pause, a server on Vercel looks disconnected
  // until its next query, although everything works.
  const dbConnected = await mongoose.connection.db
    .command({ ping: 1 })
    .then(() => true, () => false)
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
