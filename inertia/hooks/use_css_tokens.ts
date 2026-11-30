import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class', 'style'],
  })
  return () => observer.disconnect()
}

/** Read the active CSS foundations without duplicating their values in TypeScript. */
export function useCssTokens(names: readonly string[]) {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      const styles = getComputedStyle(document.documentElement)
      return JSON.stringify(
        Object.fromEntries(
          [...new Set(names)].map((name) => [name, styles.getPropertyValue(`--${name}`).trim()])
        )
      )
    },
    () => '{}'
  )
  return JSON.parse(snapshot) as Record<string, string>
}
