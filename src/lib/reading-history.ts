const STORAGE_KEY = 'michael-paul:reading-history'

export type ReadingHistory = Record<string, number>

function isReadingHistory(value: unknown): value is ReadingHistory {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(
      (timestamp) => typeof timestamp === 'number' && Number.isFinite(timestamp)
    )
  )
}

export function getReadingHistory(): ReadingHistory {
  if (typeof window === 'undefined') return {}

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return {}

    const parsed: unknown = JSON.parse(stored)
    return isReadingHistory(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

export function getLastReadAt(slug: string): number | null {
  const lastReadAt = getReadingHistory()[slug]
  return typeof lastReadAt === 'number' ? lastReadAt : null
}

export function markArticleAsRead(slug: string): void {
  if (typeof window === 'undefined' || !slug) return

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...getReadingHistory(),
        [slug]: Date.now(),
      })
    )
  } catch {
    // Reading history is a nice-to-have; ignore unavailable/blocked storage.
  }
}

export function formatLastRead(timestamp: number, now: number = Date.now()): string {
  const elapsed = Math.max(0, now - timestamp)
  const minutes = Math.floor(elapsed / 60_000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`

  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`

  const weeks = Math.floor(days / 7)
  if (weeks < 5) return `${weeks}w ago`

  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`

  return `${Math.floor(days / 365)}y ago`
}
