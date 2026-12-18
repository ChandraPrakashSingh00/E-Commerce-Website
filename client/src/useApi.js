import { useEffect, useState } from 'react'
import { request } from './api'

// Last answer for each path. A page you come back to shows at once, at the same
// scroll position, while fresh data loads in the background.
const cache = new Map()

export function useApi(path) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({})

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    request(path, { signal }).then(
      (data) => {
        if (signal.aborted) return
        cache.set(path, data)
        setResult({ path, attempt, data })
      },
      (error) => {
        if (!signal.aborted) setResult({ path, attempt, error })
      },
    )
    return () => controller.abort()
  }, [path, attempt])

  const settled = result.path === path && result.attempt === attempt
  const data = settled ? result.data : cache.get(path)

  return {
    data,
    error: settled ? result.error : undefined,
    loading: !settled && !data,
    previous: result.data,
    reload: () => setAttempt((n) => n + 1),
  }
}
