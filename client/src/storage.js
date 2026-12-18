function readSaved(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

export function readList(key) {
  const saved = readSaved(key)
  return Array.isArray(saved) ? saved : []
}

export function readCoupon(key) {
  const saved = readSaved(key)
  return saved?.code && Number.isFinite(saved.percent) ? saved : null
}

// There is no login, so this browser remembers the secret token of each order
// placed from it. That is what "Your orders" shows.
const ORDERS_KEY = 'orders'

export const savedOrderTokens = () => readList(ORDERS_KEY)

export function saveOrderToken(token) {
  const tokens = [token, ...savedOrderTokens()].slice(0, 50)
  localStorage.setItem(ORDERS_KEY, JSON.stringify(tokens))
}
