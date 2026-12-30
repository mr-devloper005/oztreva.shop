'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, Menu, Search, UserRound, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { BrandMark } from '@/editable/shell/BrandMark'

const iconButton = 'inline-flex h-11 w-11 items-center justify-center text-white transition-opacity duration-200 hover:opacity-70'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const links = globalContent.nav.primaryLinks
  const contact = globalContent.nav.actions.primary
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <header className="on-dark absolute inset-x-0 top-0 z-50 text-white">
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-[calc(var(--editable-container)+3rem)] items-center justify-between gap-6 px-5 sm:px-6 lg:h-[104px]">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${SITE_CONFIG.name} home`}>
          <BrandMark className="h-7 w-auto lg:h-8" />
          <span className="text-lg font-bold">{SITE_CONFIG.name}</span>
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((item) => {
            const active = isActive(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative block py-3 text-sm transition-opacity duration-200 ${active ? 'font-bold after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:border-x-4 after:border-b-4 after:border-x-transparent after:border-b-white' : 'font-medium text-white/85 hover:text-white'}`}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1">
          <Link href="/search" className={iconButton} aria-label="Search"><Search className="h-5 w-5" /></Link>
          {session ? (
            <button type="button" onClick={logout} className={`${iconButton} hidden sm:inline-flex`} aria-label={`Log out ${session.name}`} title="Log out"><LogOut className="h-5 w-5" /></button>
          ) : (
            <Link href="/login" className={`${iconButton} hidden sm:inline-flex`} aria-label="Log in"><UserRound className="h-5 w-5" /></Link>
          )}
          <Link href={contact.href} className="ml-3 hidden min-h-11 items-center bg-[var(--slot4-accent)] px-6 text-xs font-bold uppercase transition-colors duration-200 hover:bg-[#b90505] lg:inline-flex">{contact.label}</Link>
          <button type="button" onClick={() => setOpen(true)} className={`${iconButton} lg:hidden`} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"><Menu className="h-6 w-6" /></button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--slot4-dark-bg)] px-5 pb-8 sm:px-6 lg:hidden">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <span className="flex items-center gap-3 text-lg font-bold"><BrandMark className="h-7 w-auto" /> {SITE_CONFIG.name}</span>
            <button type="button" autoFocus onClick={() => setOpen(false)} className={iconButton} aria-label="Close menu"><X className="h-6 w-6" /></button>
          </div>
          <ul className="mt-6 border-t border-white/15">
            {[...links, { label: 'Search', href: '/search' }].map((item) => (
              <li key={item.href} className="border-b border-white/15">
                <Link href={item.href} onClick={() => setOpen(false)} aria-current={isActive(item.href) ? 'page' : undefined} className={`editable-display block py-4 text-2xl ${isActive(item.href) ? 'text-white underline decoration-[var(--slot4-accent)] decoration-2 underline-offset-8' : 'text-white/85'}`}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href={contact.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-center bg-[var(--slot4-accent)] text-sm font-bold">{contact.label}</Link>
            {session ? (
              <button type="button" onClick={() => { logout(); setOpen(false) }} className="min-h-12 border border-white/60 text-sm font-bold">Log out</button>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-center border border-white/60 text-sm font-bold">Log in</Link>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}
