'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { PageHero } from '@/editable/sections/PageHero'

export default function AboutPage() {
  const about = pagesContent.about
  return (
    <EditableSiteShell>
      <main>
          <PageHero title={about.title} />
          <section className={`${dc.shell.section} ${dc.shell.sectionY}`}>
            <div className="mx-auto max-w-3xl">
              <p className="serif-lead drop-cap text-xl leading-[1.6] sm:text-[1.6rem] sm:leading-[1.52]">{about.description}</p>
              <div className="mt-10 space-y-6 text-base leading-[1.85]">
                {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <ul className="mt-14 border-t border-[var(--editable-border)]">
                {about.values.map((value) => (
                  <li key={value.title} className="border-b border-[var(--editable-border)]">
                    <Link href={value.href} className="group flex items-center justify-between gap-6 py-6">
                      <span>
                        <span className="editable-display block text-2xl transition-colors duration-200 group-hover:text-[var(--slot4-accent)]">{value.title}</span>
                        <span className="mt-1 block text-sm text-[var(--slot4-muted-text)]">{value.description}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-[var(--slot4-accent)]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
      </main>
    </EditableSiteShell>
  )
}
