'use client'

import { useEffect } from 'react'
import { markArticleAsRead } from '@/lib/reading-history'

export function RecordArticleRead({ slug }: { slug: string }) {
  useEffect(() => {
    markArticleAsRead(slug)
  }, [slug])

  return null
}
