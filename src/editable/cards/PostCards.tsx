import Link from 'next/link'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { PostImage } from '@/editable/cards/PostImage'
import { PostMeta } from '@/editable/sections/PageHero'
import { categoryOf, coverOf, dateOf, excerptOf, hrefOf, imagesOf, kindLabel, logoOf, toPlainText } from '@/editable/cards/post-view'

export { toPlainText }

export const getEditablePostImage = (post?: SitePost | null) => imagesOf(post)[0] || coverOf(post)
export const getEditableExcerpt = excerptOf
export const getEditableCategory = (post?: SitePost | null) => categoryOf(post) || 'Featured'
export const postHref = (task: TaskKey, post: SitePost, route = `/${task}`) => `${route}/${post.slug}`

type CardProps = { post: SitePost; href: string; task?: TaskKey }

function CardImage({ post, className = '' }: { post: SitePost; className?: string }) {
  const image = imagesOf(post)[0]
  const isLogo = Boolean(image) && image === logoOf(post)
  return (
    <div className={`overflow-hidden ${isLogo ? 'bg-white' : 'bg-[var(--slot4-media-bg)]'} ${className}`}>
      <PostImage src={image} fallback={coverOf(post)} className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${isLogo ? 'object-contain p-6' : 'object-cover'}`} />
    </div>
  )
}

/** The reference article card: photo, overlapping red tag, serif title, date, reading time. */
export function RailPostCard({ post, href, task = 'article' }: CardProps & { index?: number }) {
  const date = dateOf(post)
  return (
    <article className="h-full">
      <Link href={href} className="group flex h-full flex-col bg-white text-center shadow-[0_10px_30px_rgba(16,32,36,0.08)] transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(16,32,36,0.16)]">
        <CardImage post={post} className="aspect-[16/10]" />
        <div className="flex flex-1 flex-col items-center px-6 pb-8">
          <span className={`${dc.type.tag} relative -mt-3 max-w-full truncate`}>{categoryOf(post) || kindLabel[task]}</span>
          <h3 className="mt-5 line-clamp-3 text-balance text-2xl leading-[1.25] text-[var(--slot4-page-text)] transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-[var(--slot4-accent)]">{post.title}</h3>
          {date ? <p className="mt-3 text-sm text-[var(--slot4-soft-muted-text)]">{date}</p> : null}
          <PostMeta post={post} task={task} className="mt-auto pt-5" />
        </div>
      </Link>
    </article>
  )
}

/** Sidebar card used under "Our latest publications". */
export function CompactIndexCard({ post, href, task = 'article' }: CardProps & { index?: number }) {
  const date = dateOf(post)
  return (
    <article className="border-b border-[var(--editable-border)] pb-8 last:border-0">
      <Link href={href} className="group flex flex-col items-center text-center">
        <CardImage post={post} className="aspect-[16/10] w-full" />
        <span className={`${dc.type.tag} mt-5 max-w-full truncate`}>{categoryOf(post) || kindLabel[task]}</span>
        <h3 className="mt-3 line-clamp-3 text-balance text-xl leading-snug transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-[var(--slot4-accent)]">{post.title}</h3>
        {date ? <p className="mt-2 text-sm text-[var(--slot4-soft-muted-text)]">{date}</p> : null}
        <PostMeta post={post} task={task} className="mt-3" />
      </Link>
    </article>
  )
}

/** One line per post, for long lists. */
export function ArticleListCard({ post, href, task = 'article' }: CardProps & { index?: number }) {
  return (
    <article className="border-b border-[var(--editable-border)]">
      <Link href={href} className="group grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0">
          <h3 className="text-xl leading-snug transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-[var(--slot4-accent)]">{post.title}</h3>
          <p className="mt-1.5 text-sm text-[var(--slot4-muted-text)]">{[categoryOf(post) || kindLabel[task], dateOf(post)].filter(Boolean).join(', ')}</p>
        </div>
        <PostMeta post={post} task={task} />
      </Link>
    </article>
  )
}

/** Horizontal feature: large photo beside the title and excerpt. */
export function EditorialFeatureCard({ post, href, label, task = 'article' }: CardProps & { label?: string }) {
  return (
    <article>
      <Link href={href} className="group grid bg-white md:grid-cols-2">
        <CardImage post={post} className="aspect-[16/10] md:aspect-auto md:min-h-[320px]" />
        <div className="flex flex-col items-start justify-center p-7 sm:p-10">
          <span className={dc.type.tag}>{label || categoryOf(post) || kindLabel[task]}</span>
          <h3 className="mt-5 text-3xl leading-tight [overflow-wrap:anywhere] group-hover:text-[var(--slot4-accent)]">{post.title}</h3>
          <p className="mt-4 line-clamp-4 text-base leading-7 text-[var(--slot4-muted-text)]">{excerptOf(post, 220)}</p>
        </div>
      </Link>
    </article>
  )
}

export function PostGrid({ posts, task }: { posts: SitePost[]; task: TaskKey }) {
  return (
    <div className={dc.layout.cardGrid}>
      {posts.map((post) => <RailPostCard key={post.id || post.slug} post={post} task={task} href={hrefOf(task, post)} />)}
    </div>
  )
}
