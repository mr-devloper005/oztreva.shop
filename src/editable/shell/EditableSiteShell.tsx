'use client'

import type { ReactNode } from 'react'
import { EditableNavbar } from '@/editable/shell/EditableNavbar'
import { EditableFooter } from '@/editable/shell/EditableFooter'
import { EditablePageMotion } from '@/editable/shell/EditablePageMotion'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

const ICON_VERSION = '20261230'

export function EditableSiteShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <>
      {/* React hoists these into <head>, so every page advertises the brand icons. */}
      <link rel="icon" href={`/favicon.ico?v=${ICON_VERSION}`} sizes="48x48" />
      <link rel="icon" href={`/favicon.svg?v=${ICON_VERSION}`} type="image/svg+xml" />
      <link rel="apple-touch-icon" href={`/apple-icon.png?v=${ICON_VERSION}`} />
    <div className={`editable-site-root ${dc.shell.page} relative flex min-h-screen flex-col ${className}`}>
      <a href="#content" className="sr-only z-[60] bg-white px-5 py-3 text-sm font-bold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <EditableNavbar />
      <EditablePageMotion>{children}</EditablePageMotion>
      <EditableFooter />
    </div>
    </>
  )
}
