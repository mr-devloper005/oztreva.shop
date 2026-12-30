const icons = {
  Facebook: 'M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4a23 23 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.5H7.4v3.2h2.8V22z',
  X: 'M17.7 3h3.1l-6.8 7.7L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.2-8.3L1.7 3h6.4l4.5 5.9zm-1.1 16.2h1.7L7.2 4.7H5.4z',
  LinkedIn: 'M6.9 21H3.3V9h3.6zM5.1 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM21 21h-3.6v-5.9c0-1.4 0-3.2-2-3.2s-2.200 1.500-2.200 3.100V21H9.600V9H13v1.600h.1c.5-.9 1.700-1.900 3.500-1.900 3.700 0 4.400 2.400 4.400 5.600z',
} as const

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url)
  const links = [
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['X', `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(title)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ] as const
  return (
    <div className="flex items-center gap-1">
      <span className="mr-3 text-sm font-bold">Share</span>
      {links.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} className="inline-flex h-11 w-11 items-center justify-center transition-opacity duration-200 hover:opacity-70">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d={icons[name]} /></svg>
        </a>
      ))}
    </div>
  )
}
