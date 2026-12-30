import type { Metadata } from 'next'
import { SchemaJsonLd } from '@/components/seo/schema-jsonld'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'
import { fetchHomeTimeSections, fetchPaginatedTaskPosts } from '@/lib/task-data'
import { pagesContent } from '@/editable/content/pages.content'
import { toViewPost, uniquePosts } from '@/editable/cards/post-view'
import { HomeView, type HomeTaskGroup } from '@/editable/sections/HomeSections'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { Ads } from '@/lib/ads'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/',
    title: pagesContent.home.metadata.title,
    description: pagesContent.home.metadata.description,
    openGraphTitle: pagesContent.home.metadata.openGraphTitle,
    openGraphDescription: pagesContent.home.metadata.openGraphDescription,
    image: SITE_CONFIG.defaultOgImage,
    keywords: [...pagesContent.home.metadata.keywords],
  })
}

const HOME_LIMIT = 24

// Documents lead the homepage; everything else follows in configured order.
const taskOrder = (key: TaskKey) => (key === 'pdf' ? 0 : 1)

/**
 * Task-scoped feeds, so posts that arrive without type metadata still land in
 * the right section (the unscoped feed cannot place them).
 */
async function loadGroups(): Promise<HomeTaskGroup[]> {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled).sort((a, b) => taskOrder(a.key) - taskOrder(b.key))
  return Promise.all(
    tasks.map(async (task) => {
      const { posts, pagination } = await fetchPaginatedTaskPosts(task.key, { limit: HOME_LIMIT })
      return { task, posts: uniquePosts(posts).map((post, index) => toViewPost(post, index ? 0 : 640)), total: Math.max(pagination.total, posts.length) }
    })
  )
}

export default async function HomePage() {
  const groups = await loadGroups()
  const lead = groups.find((group) => group.posts.length) || groups[0]
  const primaryTask = (lead?.task.key || 'pdf') as TaskKey
  const primaryRoute = lead?.task.route || '/pdf'
  const posts = lead?.posts || []
  const timeSections = (await Promise.all(groups.filter((group) => group.total > group.posts.length).map((group) => fetchHomeTimeSections(group.task.key, { limit: 16 })))).flat()
    .map((group) => ({ ...group, posts: group.posts.map((post) => toViewPost(post)) }))
  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/$/, '')
  const section = { primaryTask, primaryRoute, posts, timeSections, groups }

  return (
    <EditableSiteShell>
      <SchemaJsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_CONFIG.name,
          url: baseUrl,
          potentialAction: {
            '@type': 'SearchAction',
            target: `${baseUrl}/search?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        }}
      />
      <HomeView
        {...section}
        headerAd={<Ads slot="header" showLabel eager className="mx-auto my-8 w-full px-5" />}
        sidebarAd={<Ads slot="sidebar" showLabel className="mx-auto my-8 w-full px-5" />}
      />
    </EditableSiteShell>
  )
}
