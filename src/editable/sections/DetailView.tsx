'use client'

import Link from 'next/link'
import { Download, ExternalLink, Mail, Phone, Tag } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableArticleComments } from '@/editable/components/EditableArticleComments'
import { PrintButton } from '@/editable/components/PrintButton'
import { ShareLinks } from '@/editable/components/ShareLinks'
import { pagesContent } from '@/editable/content/pages.content'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { taskThemeStyle } from '@/editable/theme/task-themes'
import { CompactIndexCard, PostGrid } from '@/editable/cards/PostCards'
import { PostImage } from '@/editable/cards/PostImage'
import { HeroByline, PageHero } from '@/editable/sections/PageHero'
import { categoryOf, coverOf, documentOf, fieldOf, hrefOf, imagesOf, kindLabel, logoOf, routeOf, tagsOf, topicHref } from '@/editable/cards/post-view'

/*
  Client view on purpose: the server fetches the data and passes plain post
  records. Next streams big server-rendered trees in pieces, and React 19.2 can
  lose its hydration position on a piece placed directly inside a DOM element
  (error #418). Plain props have no such pieces.
*/

export type DetailComment = { id: string; name: string; comment: string; createdAt: string }

const isHttp = (value: string) => /^https?:\/\//i.test(value)

// Hosts the site CSP (frame-src in next.config.mjs) lets us embed. Documents
// hosted elsewhere get an open/download panel instead of a blocked frame.
const EMBED_HOSTS = new Set(['api.seoparadox.com'])
const canEmbed = (url: string) => {
  if (url.startsWith('/') && !url.startsWith('//')) return true
  try {
    return EMBED_HOSTS.has(new URL(url).host)
  } catch {
    return false
  }
}

const mapSrcFor = (post: SitePost) => {
  const address = fieldOf(post, ['address', 'location', 'city'])
  const lat = fieldOf(post, ['lat', 'latitude'])
  const lng = fieldOf(post, ['lng', 'lon', 'longitude'])
  if (lat && lng) return `https://maps.google.com/maps?q=${encodeURIComponent(`${lat},${lng}`)}&z=14&output=embed`
  if (address) return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=13&output=embed`
  return ''
}

const toolClass = 'inline-flex min-h-10 items-center gap-2.5 text-left text-sm font-bold transition-colors duration-200 hover:text-[var(--slot4-accent)] [&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0 [&>svg]:text-[var(--slot4-accent)]'

export function DetailView({ task, post, lead, body, related, comments }: { task: TaskKey; post: SitePost; lead: string; body: string; related: SitePost[]; comments: DetailComment[] }) {
  const topic = categoryOf(post)
  const topics = Array.from(new Set([topic, ...tagsOf(post)].filter(Boolean)))
  const logo = logoOf(post)
  const images = imagesOf(post)
  const photos = images.filter((url) => url !== logo)
  const file = documentOf(post)
  const showsPlace = task === 'listing' || task === 'classified'

  const sidebar = related.slice(0, 2)
  const more = related.slice(2, 5).length === 3 ? related.slice(2, 5) : related.slice(0, 3)

  return (
      <main style={taskThemeStyle(task)}>
        <PageHero
          size="full"
          image={photos[0]}
          fallback={task === 'pdf' || task === 'article' ? '/brand/hero-teal.webp' : '/brand/hero-dusk.webp'}
          emblem={logo ? <span className="mb-7 flex h-24 w-24 items-center justify-center bg-white p-2"><PostImage src={logo} fallback="/favicon.svg" alt={`${post.title} logo`} eager className="h-full w-full object-contain" /></span> : undefined}
          tag={topic || kindLabel[task]}
          tagHref={topic ? topicHref(task, topic) : routeOf(task)}
          title={post.title}
          bar={<HeroByline post={post} task={task} action={<ShareLinks url={`${SITE_CONFIG.baseUrl.replace(/\/$/, '')}${hrefOf(task, post)}`} title={post.title} />} />}
        />

        <section className={`${dc.shell.section} py-14 sm:py-20`}>
          <div className={`grid gap-x-14 gap-y-10 ${sidebar.length ? 'lg:grid-cols-[150px_minmax(0,1fr)_260px]' : 'lg:grid-cols-[150px_minmax(0,1fr)]'}`}>
            <Tools task={task} post={post} file={file} />

            <article className="min-w-0">
              {lead ? <p className="serif-lead drop-cap mb-12 text-xl leading-[1.6] sm:text-[1.6rem] sm:leading-[1.52]">{lead}</p> : null}
              {body ? <div className={`article-content max-w-[70ch] text-base leading-[1.85] ${lead ? '' : 'with-drop-cap'}`} dangerouslySetInnerHTML={{ __html: body }} /> : null}
              {file ? <DocumentPanel file={file} title={post.title} /> : null}
              {photos.length > 1 ? <Gallery images={photos} post={post} /> : null}
              {showsPlace ? <PlacePanel post={post} /> : null}
              {topics.length ? (
                <div className="no-print mt-14">
                  <h2 className="ui-heading text-sm">Tags</h2>
                  <ul className="mt-4 flex flex-wrap gap-2.5">
                    {topics.map((name) => <li key={name}><Link href={topicHref(task, name)} className="inline-flex min-h-9 items-center bg-[var(--slot4-accent)] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#b90505]">{name}</Link></li>)}
                  </ul>
                </div>
              ) : null}
              {task === 'article' ? <EditableArticleComments slug={post.slug} comments={comments} /> : null}
            </article>

            {sidebar.length ? (
              <aside className="no-print lg:border-l lg:border-[var(--editable-border)] lg:pl-9">
                <h2 className="ui-heading text-center text-xl leading-snug text-[var(--slot4-accent)]">{taskPageVoices[task].eyebrow}</h2>
                <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
                  {sidebar.map((item) => <CompactIndexCard key={item.id || item.slug} post={item} task={task} href={hrefOf(task, item)} />)}
                </div>
              </aside>
            ) : null}
          </div>
        </section>

        {more.length ? (
          <section className="no-print bg-white">
            <div className={`${dc.shell.section} ${dc.shell.sectionY}`}>
              <h2 className={`${dc.type.sectionTitle} mb-12`}>{pagesContent.detailPages[task].relatedTitle}</h2>
              <PostGrid posts={more} task={task} />
              <div className="mt-14 text-center"><Link href={routeOf(task)} className={dc.button.secondary}>Open {taskPageVoices[task].headline}</Link></div>
            </div>
          </section>
        ) : null}
      </main>
  )
}

/** Left-hand actions: only the ones this post has data for, plus print. */
function Tools({ task, post, file }: { task: TaskKey; post: SitePost; file: string }) {
  const phone = fieldOf(post, ['phone', 'telephone', 'mobile'])
  const email = fieldOf(post, ['email'])
  const website = fieldOf(post, task === 'pdf' ? ['website'] : ['website', 'url', 'link'])
  const price = task === 'classified' ? fieldOf(post, ['price', 'amount', 'budget']) : ''
  return (
    <div className="no-print flex flex-wrap gap-x-7 self-start border-b border-[var(--editable-border)] pb-4 lg:flex-col">
      {price ? <span className={toolClass}><Tag aria-hidden="true" /> {price}</span> : null}
      {file ? <a href={file} target="_blank" rel="noopener noreferrer" className={toolClass}><Download aria-hidden="true" /> Download PDF</a> : null}
      {phone ? <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className={toolClass}><Phone aria-hidden="true" /> Call</a> : null}
      {email ? <a href={`mailto:${email}`} className={toolClass}><Mail aria-hidden="true" /> Email</a> : null}
      {isHttp(website) ? <a href={website} target="_blank" rel="nofollow noopener noreferrer" className={toolClass}><ExternalLink aria-hidden="true" /> Website</a> : null}
      <PrintButton className={toolClass} />
    </div>
  )
}

function DocumentPanel({ file, title }: { file: string; title: string }) {
  return (
    <section className="no-print mt-14 border border-[var(--editable-border)] bg-white" aria-label="Document">
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="ui-heading text-base">Read the full document</h2>
          <p className="mt-1 truncate text-sm text-[var(--slot4-muted-text)]">{decodeURIComponentSafe(file.split(/[?#]/)[0].split('/').pop() || title)}</p>
        </div>
        <a href={file} target="_blank" rel="noopener noreferrer" className={`${dc.button.primary} shrink-0`}><Download className="h-4 w-4" aria-hidden="true" /> Open PDF</a>
      </div>
      {canEmbed(file) ? <iframe src={file} title={title} loading="lazy" className="h-[78vh] w-full border-t border-[var(--editable-border)]" /> : null}
    </section>
  )
}

function decodeURIComponentSafe(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function Gallery({ images, post }: { images: string[]; post: SitePost }) {
  return (
    <section className="mt-14" aria-label="Photos">
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.slice(0, 12).map((image, index) => (
          <li key={image} className="overflow-hidden bg-[var(--slot4-media-bg)]">
            <a href={image} target="_blank" rel="noopener noreferrer" className="block"><PostImage src={image} fallback={coverOf(post)} alt={`${post.title}, photo ${index + 1}`} className="aspect-[4/3] w-full object-cover" /></a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function PlacePanel({ post }: { post: SitePost }) {
  const website = fieldOf(post, ['website', 'url'])
  const rows: Array<[string, string, string?]> = [
    ['Address', fieldOf(post, ['address', 'location', 'city'])],
    ['Phone', fieldOf(post, ['phone', 'telephone', 'mobile'])],
    ['Email', fieldOf(post, ['email'])],
    ['Website', website.replace(/^https?:\/\//, '').replace(/\/$/, ''), isHttp(website) ? website : undefined],
    ['Condition', fieldOf(post, ['condition'])],
  ]
  const visible = rows.filter(([, value]) => value)
  const map = mapSrcFor(post)
  if (!visible.length && !map) return null
  return (
    <section className="mt-14 border border-[var(--editable-border)] bg-white" aria-label="Business details">
      <h2 className="ui-heading px-6 pt-6 text-base">Business details</h2>
      <dl className="px-6 pb-4 pt-2">
        {visible.map(([label, value, href]) => (
          <div key={label} className="grid gap-1 border-b border-[var(--editable-border)] py-4 last:border-0 sm:grid-cols-[120px_minmax(0,1fr)]">
            <dt className="text-sm text-[var(--slot4-muted-text)]">{label}</dt>
            <dd className="break-words text-sm font-semibold">{href ? <a href={href} target="_blank" rel="nofollow noopener noreferrer" className="text-[var(--slot4-accent)] underline underline-offset-4">{value}</a> : value}</dd>
          </div>
        ))}
      </dl>
      {map ? <iframe src={map} title={`Map for ${post.title}`} loading="lazy" className="no-print h-80 w-full border-0" /> : null}
    </section>
  )
}
