'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Backend image with a brand fallback. Swaps when the URL is missing, fails to
 * load, or (for full-bleed use) is too small to be stretched across the page.
 */
export function PostImage({ src, fallback, alt = '', className = '', eager = false, minWidth = 0 }: { src?: string; fallback: string; alt?: string; className?: string; eager?: boolean; minWidth?: number }) {
  const [rejected, setRejected] = useState<string | null>(null)
  const ref = useRef<HTMLImageElement>(null)
  const active = src && src !== rejected ? src : fallback

  // Covers images that failed or finished before hydration attached handlers.
  useEffect(() => {
    const image = ref.current
    if (!src || !image?.complete) return
    if (image.naturalWidth <= minWidth) setRejected(src)
  }, [src, minWidth])

  return (
    <img
      ref={ref}
      src={active}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => { if (src && active === src) setRejected(src) }}
      onLoad={(event) => { if (src && active === src && minWidth && event.currentTarget.naturalWidth < minWidth) setRejected(src) }}
    />
  )
}
