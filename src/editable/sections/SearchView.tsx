'use client'

import { Search } from 'lucide-react'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import type { TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { pagesContent } from '@/editable/content/pages.content'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { RailPostCard } from '@/editable/cards/PostCards'
import { hrefOf } from '@/editable/cards/post-view'
import { PageHero } from '@/editable/sections/PageHero'

/*
  Client view on purpose: the server fetches the data and passes plain post
  records. Next streams big server-rendered trees in pieces, and React 19.2 can
  lose its hydration position on a piece placed directly inside a DOM element
  (error #418). Plain props have no such pieces.
*/

type SearchViewProps = {
  query: string
  category: string
  task: string
  tasks: TaskKey[]
  results: Array<{ task: TaskKey; post: SitePost }>
  total: number
}

export function SearchView({ query, category, task, tasks, results, total }: SearchViewProps) {
  return (
      <main>
        <PageHero
          title={pagesContent.search.hero.title}
          bar={
            <form action="/search" className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px_auto]">
              <input name="q" type="search" defaultValue={query} placeholder={pagesContent.search.hero.placeholder} aria-label="Search" className={dc.field} />
              <select name="task" defaultValue={task} aria-label="Content type" className={dc.field}>
                <option value="">All content</option>
                {tasks.map((item) => <option key={item} value={item}>{taskPageVoices[item].headline}</option>)}
              </select>
              <select name="category" defaultValue={category} aria-label="Category" className={dc.field}>
                <option value="">All categories</option>
                {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
              </select>
              <button className={dc.button.primary}><Search className="h-4 w-4" aria-hidden="true" /> Search</button>
            </form>
          }
        />
        <section className={`${dc.shell.section} ${dc.shell.sectionY}`}>
          {results.length ? (
            <>
              <h2 className={`${dc.type.sectionTitle} mb-12`}>
                {query || category ? `${total} ${total === 1 ? 'result' : 'results'}${query ? ` for “${query}”` : ''}` : pagesContent.search.resultsTitle}
              </h2>
              <div className={dc.layout.cardGrid}>
                {results.map(({ task: kind, post }) => <RailPostCard key={`${kind}-${post.slug}`} post={post} task={kind} href={hrefOf(kind, post)} />)}
              </div>
              {total > results.length ? <p className="mt-12 text-center text-sm text-[var(--slot4-muted-text)]">Showing the {results.length} most recent. Add a word to narrow the results.</p> : null}
            </>
          ) : (
            <div className="mx-auto max-w-lg py-8 text-center">
              <h2 className="text-3xl leading-tight">{query ? `No results for “${query}”` : 'Nothing to show yet'}</h2>
              <p className="mt-4 text-base leading-7 text-[var(--slot4-muted-text)]">{query || category ? 'Check the spelling, or try fewer words or another category.' : 'Published posts will be searchable here.'}</p>
            </div>
          )}
        </section>
      </main>
  )
}
