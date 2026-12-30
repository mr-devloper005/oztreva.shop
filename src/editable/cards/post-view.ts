import type { SitePost } from '@/lib/site-connector'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { isValidCategory, normalizeCategory } from '@/lib/categories'

/*
  Read-only helpers that turn a master-panel post into display values. Every
  value comes from the post itself; a field that is missing returns '' so the
  UI can leave it out instead of inventing something.
*/

/** Set to false to hide publish dates everywhere. */
export const SHOW_PUBLISH_DATES = true

export const contentOf = (post?: SitePost | null): Record<string, unknown> =>
  post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}

export const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export function fieldOf(post: SitePost, keys: string[]) {
  const content = contentOf(post)
  for (const key of keys) {
    const value = content[key]
    const text = typeof value === 'number' ? String(value) : asText(value)
    if (text) return text
  }
  return ''
}

// Two tag-strip passes (before and after entity decoding) also catch
// entity-encoded markup such as &lt;p&gt;.
export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const isUrl = (value: string) => value.startsWith('/') || /^https?:\/\//i.test(value)
const isDocument = (value: string) => /\.(pdf|docx?|pptx?|xlsx?)(\?|#|$)/i.test(value)

export const logoOf = (post: SitePost) => {
  const logo = asText(contentOf(post).logo)
  return isUrl(logo) ? logo : ''
}

export function imagesOf(post?: SitePost | null): string[] {
  if (!post) return []
  const content = contentOf(post)
  const media = Array.isArray(post.media) ? post.media.map((item) => asText(item?.url)) : []
  const images = Array.isArray(content.images) ? content.images.map(asText) : []
  const single = ['image', 'featuredImage', 'thumbnail', 'logo', 'avatar'].map((key) => asText(content[key]))
  return Array.from(new Set([...media, ...images, ...single].filter((url) => url && isUrl(url) && !isDocument(url))))
}

export function documentOf(post: SitePost) {
  const direct = fieldOf(post, ['fileUrl', 'pdfUrl', 'documentUrl', 'file', 'pdf', 'document'])
  if (direct && isUrl(direct)) return direct
  const media = Array.isArray(post.media) ? post.media.map((item) => asText(item?.url)) : []
  return [...media, fieldOf(post, ['url'])].find((url) => url && isUrl(url) && isDocument(url)) || ''
}

const hash = (value: string) => {
  let h = 0
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0
  return h
}

/** Brand artwork for posts published without an image. Stable per post. */
export const coverOf = (post?: SitePost | null) => `/brand/cover-${(hash(post?.slug || post?.id || 'x') % 6) + 1}.webp`

export const bodyOf = (post: SitePost) => {
  const content = contentOf(post)
  return asText(content.body) || asText(content.description) || asText(content.details) || asText(post.summary)
}

export function excerptOf(post?: SitePost | null, limit = 160) {
  if (!post) return ''
  const content = contentOf(post)
  const clean = [post.summary, content.summary, content.excerpt, content.description, content.body].map(toPlainText).find(Boolean) || ''
  if (clean.length <= limit) return clean
  return `${clean.slice(0, limit).replace(/\s+\S*$/, '')}…`
}

const TYPE_TAGS = new Set<string>(SITE_CONFIG.tasks.flatMap((task) => [task.key, task.contentType]))

export const tagsOf = (post: SitePost) =>
  (Array.isArray(post.tags) ? post.tags : []).filter((tag): tag is string => typeof tag === 'string' && Boolean(tag.trim()) && !TYPE_TAGS.has(tag.trim().toLowerCase()))

export const categoryOf = (post?: SitePost | null) => (post ? asText(contentOf(post).category) || tagsOf(post)[0] || '' : '')

/** Short singular label for the red tag when a post has no category. */
export const kindLabel: Record<TaskKey, string> = {
  pdf: 'Publication',
  listing: 'Business',
  article: 'Article',
  classified: 'Classified',
  image: 'Gallery',
  profile: 'Profile',
  sbm: 'Bookmark',
}

export const authorOf = (post: SitePost) => asText(post.authorName) || fieldOf(post, ['author']) || SITE_CONFIG.name

export function readMinutes(post: SitePost) {
  const known = contentOf(post)[MINUTES_KEY]
  if (typeof known === 'number') return known
  const words = toPlainText(bodyOf(post)).split(' ').filter(Boolean).length
  return words ? Math.max(1, Math.round(words / 200)) : 0
}

export function dateOf(post: SitePost) {
  if (!SHOW_PUBLISH_DATES) return ''
  const date = new Date(post.publishedAt || post.createdAt || '')
  if (Number.isNaN(date.getTime())) return ''
  const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(date)
  return `${part({ weekday: 'long' })}, ${part({ day: '2-digit', month: 'long', year: 'numeric' })}`
}

export const locationOf = (post: SitePost) => fieldOf(post, ['location', 'city', 'address'])

export const routeOf = (task: TaskKey) => SITE_CONFIG.tasks.find((item) => item.key === task)?.route || `/${task}`

export const hrefOf = (task: TaskKey, post: SitePost) => `${routeOf(task)}/${post.slug}`

/** Known categories open the filtered archive; free-form tags open search. */
export const topicHref = (task: TaskKey, topic: string) =>
  isValidCategory(topic) ? `${routeOf(task)}?category=${normalizeCategory(topic)}` : `/search?q=${encodeURIComponent(topic)}`

export const timeOf = (post: SitePost) => new Date(post.publishedAt || post.createdAt || 0).getTime() || 0

export function uniquePosts(posts: SitePost[]) {
  return Array.from(new Map(posts.filter((post) => post.slug).map((post) => [post.slug, post])).values())
}

const MINUTES_KEY = '__readMinutes'
const VIEW_FIELDS = [
  'category', 'logo', 'images', 'image', 'featuredImage', 'thumbnail', 'avatar', 'author',
  'fileUrl', 'pdfUrl', 'documentUrl', 'file', 'pdf', 'document', 'url', 'website', 'link',
  'phone', 'telephone', 'mobile', 'email', 'price', 'amount', 'budget', 'condition',
  'address', 'location', 'city', 'lat', 'latitude', 'lng', 'lon', 'longitude',
]

/**
 * The part of a post the UI displays, for sending to the browser. Leaves out
 * the full text; `excerpt` sets how much of it to keep as the summary.
 */
export function toViewPost(post: SitePost, excerpt = 0): SitePost {
  const content = contentOf(post)
  const kept: Record<string, unknown> = { [MINUTES_KEY]: readMinutes(post) }
  for (const key of VIEW_FIELDS) if (content[key] != null) kept[key] = content[key]
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    summary: excerpt ? excerptOf(post, excerpt) : null,
    content: kept,
    media: post.media,
    tags: post.tags,
    authorName: post.authorName,
    publishedAt: post.publishedAt,
    createdAt: post.createdAt,
  }
}
