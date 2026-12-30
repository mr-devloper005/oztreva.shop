import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo'
import { normalizeCategory } from '@/lib/categories'
import { fetchSiteFeed, type SitePost } from '@/lib/site-connector'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { pagesContent } from '@/editable/content/pages.content'
import { SearchView } from '@/editable/sections/SearchView'
import { asText, contentOf, tagsOf, timeOf, toPlainText, toViewPost, uniquePosts } from '@/editable/cards/post-view'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

const MAX_RESULTS = 60

const isPublished = (post: SitePost) => {
  const status = asText((post as { status?: unknown }).status).toUpperCase()
  return !status || status === 'PUBLISHED'
}

/** Every word of the query has to appear somewhere in the post. */
function matches(post: SitePost, words: string[], category: string) {
  const content = contentOf(post)
  if (category && normalizeCategory(asText(content.category)) !== category) return false
  const haystack = [post.title, post.summary, content.description, content.body, content.excerpt, content.category, content.location, content.address, content.city, tagsOf(post).join(' ')]
    .map(toPlainText).join(' ').toLowerCase()
  return words.every((word) => haystack.includes(word))
}

export default async function SearchPage({ searchParams }: { searchParams?: Promise<{ q?: string | string[]; category?: string | string[]; task?: string | string[] }> }) {
  const resolved = (await searchParams) || {}
  const param = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value || '').trim()
  const query = param(resolved.q)
  const category = param(resolved.category) ? normalizeCategory(param(resolved.category)) : ''
  const taskParam = param(resolved.task).toLowerCase()
  const enabled = SITE_CONFIG.tasks.filter((item) => item.enabled)
  const active = enabled.some((item) => item.key === taskParam) ? enabled.filter((item) => item.key === taskParam) : enabled
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)

  // Task-scoped feeds tell us each post's route even when it carries no type.
  const feeds = await Promise.all(active.map(async (item) => {
    const feed = await fetchSiteFeed(words.length || category ? 1000 : MAX_RESULTS, { fresh: true, task: item.contentType })
    return uniquePosts(feed?.posts || []).filter(isPublished).map((post) => ({ task: item.key as TaskKey, post }))
  }))
  const found = feeds.flat()
    .filter(({ post }) => matches(post, words, category))
    .sort((a, b) => timeOf(b.post) - timeOf(a.post))
  const results = found.slice(0, MAX_RESULTS).map(({ task, post }) => ({ task, post: toViewPost(post) }))

  return (
    <EditableSiteShell>
      <SearchView
        query={query}
        category={category}
        task={active.length === 1 && taskParam ? taskParam : ''}
        tasks={enabled.map((item) => item.key)}
        results={results}
        total={found.length}
      />
    </EditableSiteShell>
  )
}
