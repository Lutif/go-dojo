import { useSyncExternalStore } from 'react'

// Same width as Tailwind's `max-md:`. The desktop window never gets this small.
const query = window.matchMedia('(max-width: 767.98px)')

const subscribe = (onChange: () => void) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** True on phone-sized screens. */
export const useNarrow = (): boolean => useSyncExternalStore(subscribe, () => query.matches)
