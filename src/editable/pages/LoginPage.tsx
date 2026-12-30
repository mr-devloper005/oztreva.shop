import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { StreamSlot } from '@/editable/shell/StreamSlot'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { PageHero } from '@/editable/sections/PageHero'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Log in', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  const copy = pagesContent.auth.login
  return (
    <EditableSiteShell>
      <main>
        <StreamSlot>
          <PageHero title={copy.title} />
          <section className="mx-auto max-w-xl px-5 py-16 sm:px-6 sm:py-20">
            <div className="bg-white p-6 sm:p-10">
              <EditableLocalLoginForm />
              <p className="mt-7 text-sm text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="font-bold text-[var(--slot4-accent)] underline underline-offset-4">{copy.createCta}</Link></p>
            </div>
          </section>
        </StreamSlot>
      </main>
    </EditableSiteShell>
  )
}
