import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { BrandMark } from '@/editable/shell/BrandMark'

export function EditableFooter() {
  return (
    <footer className="on-dark bg-[var(--editable-footer-bg)] text-white">
      <div className="mx-auto max-w-[calc(var(--editable-container)+3rem)] px-5 sm:px-6">
        <div className="grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${SITE_CONFIG.name} home`}>
              <BrandMark className="h-8 w-auto" />
              <span className="text-lg font-bold">{SITE_CONFIG.name}</span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/75">{globalContent.footer.description}</p>
          </div>
          {globalContent.footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="ui-heading text-sm">{column.title}</h2>
              <ul className="mt-4">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 text-sm text-white/75 transition-colors duration-200 hover:text-white">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="border-t border-white/15 py-6 text-xs text-white/70">© {new Date().getFullYear()} {SITE_CONFIG.name}</p>
      </div>
    </footer>
  )
}
