import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { StreamSlot } from '@/editable/shell/StreamSlot'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { PageHero } from '@/editable/sections/PageHero'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: 'Sign up', description: pagesContent.auth.signup.metadataDescription })
}

export default function SignupPage() {
  const copy = pagesContent.auth.signup
  return (
    <EditableSiteShell>
      <main>
        <StreamSlot>
          <PageHero title={copy.title} />
          <section className="mx-auto max-w-xl px-5 py-16 sm:px-6 sm:py-20">
            <div className="bg-white p-6 sm:p-10">
              <EditableLocalSignupForm />
              <p className="mt-7 text-sm text-[var(--slot4-muted-text)]">Already have an account? <Link href="/login" className="font-bold text-[var(--slot4-accent)] underline underline-offset-4">{copy.loginCta}</Link></p>
            </div>
          </section>
        </StreamSlot>
      </main>
    </EditableSiteShell>
  )
}
