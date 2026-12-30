'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { StreamSlot } from '@/editable/shell/StreamSlot'

/** Keyed on the pathname so the short page fade replays on every navigation. */
export function EditablePageMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return (
    <div key={pathname} id="content" className="editable-enter min-h-0 flex-1">
      <StreamSlot>{children}</StreamSlot>
    </div>
  )
}
