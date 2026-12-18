import { useEffect, useState } from 'react'

// State that is kept in localStorage under `key` and is the same in every open
// tab. `read` gets the saved value, see storage.js.
export function useSaved(key, read) {
  const [value, setValue] = useState(() => read(key))

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === key) setValue(read(key))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key, read])

  return [value, setValue]
}
