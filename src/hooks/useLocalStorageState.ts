import { useEffect, useState } from 'react'

type Updater<T> = T | ((previous: T) => T)

/**
 * State mirrored to localStorage. Reads once on mount (falling back to the
 * initial value when storage is unavailable or corrupted) and writes on change.
 */
export function useLocalStorageState<T>(key: string, initial: T | (() => T)): [T, (value: Updater<T>) => void] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) return JSON.parse(raw) as T
    } catch {
      // corrupted JSON or storage blocked — use the initial value
    }
    return typeof initial === 'function' ? (initial as () => T)() : initial
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // quota exceeded or storage disabled — nothing to do
    }
  }, [key, state])

  return [state, setState]
}
