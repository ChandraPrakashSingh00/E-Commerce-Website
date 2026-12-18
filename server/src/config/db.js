import mongoose from 'mongoose'

let connection

async function connect() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error(
      'MONGODB_URI is not set. Copy .env.example to .env, or on a hosting service add it to the environment variables.',
    )
  }

  const { connection: db } = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10, // a free MongoDB Atlas database allows few connections
  })
  console.log(`MongoDB connected: ${db.host}/${db.name}`)
}

// Connects once, however often it is called. If it fails, the next call tries
// again.
export function connectDB() {
  connection ??= connect().catch((err) => {
    connection = undefined
    throw err
  })
  return connection
}
