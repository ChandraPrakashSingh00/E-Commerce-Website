// Loads server/.env however the server is started (npm, node or nodemon).
// Import this first, before any file that reads process.env.
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const envFile = fileURLToPath(new URL('../../.env', import.meta.url))

// On a hosting service there is no .env file; the values are set there instead.
if (existsSync(envFile)) process.loadEnvFile(envFile)
