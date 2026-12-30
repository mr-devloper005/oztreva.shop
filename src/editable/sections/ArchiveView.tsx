'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import type { TaskKey } from '@/lib/site-config'
import type { SiteFeedPagination, SitePost } from '@/lib/site-connector'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { taskThemeStyle } from '@/editable/theme/task-themes'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { PostGrid } from '@/editable/cards/PostCards'
import { PageHero } from '@/editable/sections/PageHero'

/*
  Client view on purpose: the server fetches the data and passes plain post
  records. Next streams big server-rendered trees in pieces, and React 19.2 can
  lose its hydration position on a piece placed directly inside a DOM element
  (error #418). Plain props have no such pieces.
*/

function pageHref(basePath: string, category: string, page: number) {
  const params = new URLSearchParams()
  if (category && category !== 'all') params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

export function ArchiveView({ task, posts, pagination, category, basePath }: { task: TaskKey; posts: SitePost[]; pagination: SiteFeedPagination; category: string; basePath: string }) {
  const voice = taskPageVoices[task]
  const page = pagination.page || 1
  const filtered = category !== 'all'
  const categoryName = CATEGORY_OPTIONS.find((item) => item.slug === category)?.name || category
  const total = Math.max(pagination.total, posts.length)

  return (
      <main style={taskThemeStyle(task)}>
        <PageHero
          title={voice.headline}
          tag={filtered ? categoryName : undefined}
          intro={voice.description}
          fallback={task === 'pdf' || task === 'article' ? '/brand/hero-teal.webp' : '/brand/hero-dusk.webp'}
          bar={
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold">{total} {total === 1 ? 'result' : 'results'}{filtered ? ` in ${categoryName}` : ''}</p>
              <form action={basePath} className="flex gap-3">
                <div className="relative min-w-0 flex-1 sm:w-64">
                  <select key={category} name="category" defaultValue={category} aria-label={voice.filterLabel} className="h-11 w-full appearance-none border border-white/60 bg-[#0d1c20]/60 pl-4 pr-10 text-sm font-semibold text-white outline-none hover:border-white focus:border-white [&>option]:bg-white [&>option]:text-black">
                    <option value="all">All categories</option>
                    {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true" />
                </div>
                <button className={dc.button.primary}>Filter</button>
              </form>
            </div>
          }
        />

        <section className={`${dc.shell.section} ${dc.shell.sectionY}`}>
          {posts.length ? (
            <PostGrid posts={posts} task={task} />
          ) : (
            <div className="mx-auto max-w-lg py-8 text-center">
              <h2 className="text-3xl leading-tight">{filtered ? `Nothing in ${categoryName} yet` : 'Nothing here yet'}</h2>
              <p className="mt-4 text-base leading-7 text-[var(--slot4-muted-text)]">{filtered ? 'Choose another category, or browse the full section.' : voice.secondaryNote}</p>
              {filtered ? <Link href={basePath} className={`${dc.button.primary} mt-8`}>Show all categories</Link> : <Link href="/" className={`${dc.button.secondary} mt-8`}>Back to homepage</Link>}
            </div>
          )}

          {pagination.hasPrevPage || pagination.hasNextPage ? (
            <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-5 text-sm font-semibold">
              {pagination.hasPrevPage ? <Link rel="prev" href={pageHref(basePath, category, page - 1)} className={dc.button.secondary}><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous</Link> : null}
              <span>Page {page} of {pagination.totalPages || 1}</span>
              {pagination.hasNextPage ? <Link rel="next" href={pageHref(basePath, category, page + 1)} className={dc.button.secondary}>Next <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link> : null}
            </nav>
          ) : null}
        </section>
      </main>
  )
}
