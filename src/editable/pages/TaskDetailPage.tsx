import { notFound } from 'next/navigation'
import { buildPostMetadata, buildTaskMetadata } from '@/lib/seo'
import { fetchArticleComments, fetchPaginatedTaskPosts, fetchTaskPostBySlug } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { DetailView, type DetailComment } from '@/editable/sections/DetailView'
import { bodyOf, categoryOf, toPlainText, toViewPost, uniquePosts } from '@/editable/cards/post-view'

export const revalidate = 3

export async function generateEditableDetailMetadata(task: TaskKey, params: Promise<{ slug?: string; username?: string }>) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  return post ? await buildPostMetadata(task, post) : await buildTaskMetadata(task)
}

export async function EditableTaskDetailRoute({ task, params }: { task: TaskKey; params: Promise<{ slug?: string; username?: string }> }) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  if (!post) notFound()
  const [{ posts }, comments] = await Promise.all([
    fetchPaginatedTaskPosts(task, { limit: 24 }),
    task === 'article' ? fetchArticleComments(post.slug, 50) : Promise.resolve([]),
  ])
  const topic = categoryOf(post).toLowerCase()
  const others = uniquePosts(posts).filter((item) => item.slug !== post.slug)
  // Same topic first; the feed order (newest first) decides the rest.
  const related = [
    ...others.filter((item) => topic && categoryOf(item).toLowerCase() === topic),
    ...others.filter((item) => !topic || categoryOf(item).toLowerCase() !== topic),
  ]
  return <TaskDetailView task={task} post={post} related={related} comments={comments} />
}

const escapeHtml = (value: string) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const safeUrl = (value: string) => /^https?:\/\//i.test(value) ? value : '#'

const linkifyMarkdown = (value: string) => value
  .replace(/\[([^\]]+)]\((https?:\/\/[^\s)]+)\)/gi, (_match, label, url) => `<a href="${safeUrl(url)}" target="_blank" rel="nofollow noopener noreferrer">${label}</a>`)

const linkifyText = (value: string) => linkifyMarkdown(value)
  .replace(/(^|[\s(>])((https?:\/\/)[^\s<)]+)/gi, (_match, prefix, url) => `${prefix}<a href="${safeUrl(url)}" target="_blank" rel="nofollow noopener noreferrer">${url}</a>`)

const hardenLinks = (html: string) => html.replace(/<a\s+([^>]*href=["'][^"']+["'][^>]*)>/gi, (_match, attrs) => {
  let next = String(attrs).replace(/\s+on\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  if (!/\starget=/i.test(next)) next += ' target="_blank"'
  if (!/\srel=/i.test(next)) next += ' rel="nofollow noopener noreferrer"'
  return `<a ${next}>`
})

const sanitizeHtml = (html: string) => hardenLinks(html
  .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
  .replace(/<(iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi, '')
  .replace(/\s+on\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  .replace(/(href|src)=(['"])javascript:[\s\S]*?\2/gi, '$1="#"'))

const decodeMarkup = (value: string) => value
  .replace(/&lt;/gi, '<')
  .replace(/&gt;/gi, '>')
  .replace(/&quot;/gi, '"')
  .replace(/&#0?39;|&apos;/gi, "'")
  .replace(/&amp;/gi, '&')

const formatPlainText = (raw: string) => {
  // Some feeds deliver the markup entity-encoded; decode it before sanitising.
  const encoded = !/<[a-z][\s\S]*>/i.test(raw) && /&lt;\/?(p|div|h[1-6]|ul|ol|li|br|strong|a)\b/i.test(raw)
  const value = (encoded ? decodeMarkup(raw) : raw).trim()
  if (!value) return ''
  if (/<[a-z][\s\S]*>/i.test(value)) return sanitizeHtml(linkifyMarkdown(value))
  return value
    .split(/\n{2,}/)
    .map((part) => `<p>${linkifyText(escapeHtml(part).replace(/\n/g, '<br />'))}</p>`)
    .join('')
}

export function TaskDetailView({ task, post, related, comments = [] }: { task: TaskKey; post: SitePost; related: SitePost[]; comments?: DetailComment[] }) {
  const rawBody = bodyOf(post)
  const bodyText = toPlainText(rawBody)
  const summary = toPlainText(post.summary)
  // Skip the lead when the summary only repeats how the body opens.
  const lead = summary && !bodyText.startsWith(summary.replace(/(…|\.\.\.)$/, '')) ? summary : ''
  const body = formatPlainText(rawBody)

  return (
    <EditableSiteShell>
      <DetailView task={task} post={toViewPost(post)} lead={lead} body={body} related={related.slice(0, 5).map((item) => toViewPost(item))} comments={comments} />
    </EditableSiteShell>
  )
}
