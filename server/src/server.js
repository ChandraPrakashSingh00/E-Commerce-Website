import './config/env.js'
import app from './app.js'
import { connectDB } from './config/db.js'

const port = process.env.PORT || 5000

try {
  await connectDB()
} catch (err) {
  console.error(`MongoDB connection failed: ${err.message}`)
  process.exit(1)
}

app.listen(port, (err) => {
  if (err) {
    console.error(`Could not start server: ${err.message}`)
    process.exit(1)
  }
  console.log(`Server running at http://localhost:${port}`)
})
