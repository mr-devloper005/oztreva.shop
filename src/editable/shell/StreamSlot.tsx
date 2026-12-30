'use client'

import type { ReactNode } from 'react'

/**
 * Renders streamed server children from a function component instead of
 * directly inside a DOM element. React 19.2 loses its hydration position when
 * a DOM element has to wait for a streamed child (error #418); function
 * components wait safely. Wrap server children of large containers in this.
 */
export function StreamSlot({ children }: { children: ReactNode }) {
  return <>{children}</>
}
