'use client'

import { useEffect, useState } from 'react'
import { formatLastRead, getLastReadAt } from '@/lib/reading-history'

interface LastReadStatusProps {
  slug: string
  className?: string
}

export function LastReadStatus({ slug, className }: LastReadStatusProps) {
  // Render the same value on the server and during hydration, then read
  // browser-only storage after mount.
  const [label, setLabel] = useState('Unread')

  useEffect(() => {
    const update = () => {
      const lastReadAt = getLastReadAt(slug)
      setLabel(lastReadAt === null ? 'Unread' : formatLastRead(lastReadAt))
    }

    update()

    const interval = window.setInterval(update, 60_000)
    window.addEventListener('storage', update)
    // Back/forward can restore this page from bfcache without remounting.
    window.addEventListener('pageshow', update)

    return () => {
      window.clearInterval(interval)
      window.removeEventListener('storage', update)
      window.removeEventListener('pageshow', update)
    }
  }, [slug])

  return (
    <span className={className} title="Time since you last opened this article">
      {label}
    </span>
  )
}
