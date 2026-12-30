'use client'

import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { PageHero } from '@/editable/sections/PageHero'

export default function ContactPage() {
  const contact = pagesContent.contact
  return (
    <EditableSiteShell>
      <main>
          <PageHero title={contact.title} intro={contact.description} fallback="/brand/hero-dusk.webp" />
          <section className={`${dc.shell.section} ${dc.shell.sectionY} grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20`}>
            <dl className="space-y-8">
              {contact.topics.map((topic) => (
                <div key={topic.title}>
                  <dt className="editable-display text-2xl">{topic.title}</dt>
                  <dd className="mt-2 text-base leading-7 text-[var(--slot4-muted-text)]">{topic.body}</dd>
                </div>
              ))}
            </dl>
            <div className="bg-white p-6 sm:p-10">
              <h2 className="ui-heading text-xl">{contact.formTitle}</h2>
              <EditableContactLeadForm />
            </div>
          </section>
      </main>
    </EditableSiteShell>
  )
}
