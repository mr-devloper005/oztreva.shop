'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Download, FileText, Globe } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskConfig, TaskKey } from '@/lib/site-config'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { pagesContent } from '@/editable/content/pages.content'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { ArticleListCard, CompactIndexCard, PostGrid } from '@/editable/cards/PostCards'
import { StreamSlot } from '@/editable/shell/StreamSlot'
import { HeroByline, PageHero } from '@/editable/sections/PageHero'
import { categoryOf, documentOf, excerptOf, fieldOf, hrefOf, imagesOf, kindLabel, logoOf, tagsOf, timeOf, topicHref } from '@/editable/cards/post-view'

/*
  Client view on purpose: the server fetches the data and passes plain post
  records. Next streams big server-rendered trees in pieces, and React 19.2 can
  lose its hydration position on a piece placed directly inside a DOM element
  (error #418). Plain props have no such pieces.
*/

export type HomeTaskGroup = { task: TaskConfig; posts: SitePost[]; total: number }

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
  groups: HomeTaskGroup[]
}

const GRID_SIZE = 6
const SIDEBAR_SIZE = 2

const heroImage = (post: SitePost) => imagesOf(post).find((url) => url !== logoOf(post))
const wideCover = (task: TaskKey) => (task === 'pdf' ? '/brand/hero-teal.webp' : '/brand/hero-dusk.webp')

function OpenLink({ href, label }: { href: string; label: string }) {
  return <Link href={href} className={dc.button.onDark}>{label} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
}

/** Newest post of the leading section, laid out as the reference article hero. */
export function EditableHomeHero({ primaryTask, posts, groups }: HomeSectionProps) {
  const lead = posts[0]
  if (!lead) {
    const hero = pagesContent.home.hero
    return (
      <PageHero
        size="full"
        tag={hero.badge}
        title={hero.title.join(' ')}
        intro={hero.description}
        bar={
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            {groups.map(({ task }) => <OpenLink key={task.key} href={task.route} label={taskPageVoices[task.key].headline} />)}
          </div>
        }
      />
    )
  }
  const topic = categoryOf(lead)
  return (
    <PageHero
      size="full"
      image={heroImage(lead)}
      fallback={wideCover(primaryTask)}
      tag={topic || kindLabel[primaryTask]}
      tagHref={topic ? topicHref(primaryTask, topic) : undefined}
      title={<Link href={hrefOf(primaryTask, lead)} className="underline-offset-8 hover:underline hover:decoration-2">{lead.title}</Link>}
      bar={<HeroByline post={lead} task={primaryTask} action={<OpenLink href={hrefOf(primaryTask, lead)} label={primaryTask === 'pdf' ? 'Read publication' : 'View details'} />} />}
    />
  )
}

/** The opening of the lead post with its tools on the left and more posts on the right. */
export function EditableStoryRail({ primaryTask, posts }: HomeSectionProps) {
  const [lead, ...rest] = posts
  if (!lead) return null
  const href = hrefOf(primaryTask, lead)
  const file = documentOf(lead)
  const website = fieldOf(lead, ['website'])
  const excerpt = excerptOf(lead, 620)
  const topics = Array.from(new Set([categoryOf(lead), ...tagsOf(lead)].filter(Boolean))).slice(0, 6)
  const side = rest.slice(0, SIDEBAR_SIZE)
  const tool = 'inline-flex items-center gap-2.5 py-2 text-sm font-bold transition-colors duration-200 hover:text-[var(--slot4-accent)]'

  return (
    <section className={`${dc.shell.section} pb-16 pt-16 sm:pb-20 lg:pt-20`}>
      <div className={`grid gap-12 lg:gap-14 ${side.length ? 'lg:grid-cols-[150px_minmax(0,1fr)_260px]' : 'lg:grid-cols-[150px_minmax(0,1fr)]'}`}>
        <div className="flex flex-wrap gap-x-7 border-b border-[var(--editable-border)] pb-3 lg:flex-col lg:self-start">
          <Link href={href} className={tool}><FileText className="h-4 w-4 text-[var(--slot4-accent)]" aria-hidden="true" /> Open</Link>
          {file ? <a href={file} target="_blank" rel="noopener noreferrer" className={tool}><Download className="h-4 w-4 text-[var(--slot4-accent)]" aria-hidden="true" /> Download PDF</a> : null}
          {website && /^https?:\/\//i.test(website) ? <a href={website} target="_blank" rel="nofollow noopener noreferrer" className={tool}><Globe className="h-4 w-4 text-[var(--slot4-accent)]" aria-hidden="true" /> Website</a> : null}
        </div>
        <div className="min-w-0">
          {excerpt ? <p className="serif-lead drop-cap text-xl leading-[1.6] sm:text-[1.6rem] sm:leading-[1.52]">{excerpt}</p> : null}
          <Link href={href} className={`${dc.button.primary} mt-9`}>Continue reading <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          {topics.length ? (
            <div className="mt-12">
              <h2 className="ui-heading text-sm">Tags</h2>
              <TopicList topics={topics.map((name) => ({ name, href: topicHref(primaryTask, name) }))} />
            </div>
          ) : null}
        </div>
        {side.length ? (
          <aside className="lg:border-l lg:border-[var(--editable-border)] lg:pl-9">
            <h2 className="ui-heading text-center text-xl leading-snug text-[var(--slot4-accent)]">{taskPageVoices[primaryTask].eyebrow}</h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              {side.map((post) => <CompactIndexCard key={post.id || post.slug} post={post} task={primaryTask} href={hrefOf(primaryTask, post)} />)}
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  )
}

function TopicList({ topics, center = false }: { topics: Array<{ name: string; href: string }>; center?: boolean }) {
  return (
    <ul className={`mt-4 flex flex-wrap gap-2.5 ${center ? 'justify-center' : ''}`}>
      {topics.map((topic) => (
        <li key={topic.name}><Link href={topic.href} className="inline-flex min-h-9 items-center bg-[var(--slot4-accent)] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#b90505]">{topic.name}</Link></li>
      ))}
    </ul>
  )
}

function SectionHeading({ title, group }: { title: string; group: HomeTaskGroup }) {
  return (
    <div className="mb-12 text-center">
      <h2 className={dc.type.sectionTitle}>{title}</h2>
      {group.total > 0 ? (
        <Link href={group.task.route} className="mt-3 inline-flex items-center gap-2 py-1 text-sm font-semibold text-[var(--slot4-muted-text)] transition-colors hover:text-[var(--slot4-accent)]">View all {group.total} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      ) : null}
    </div>
  )
}

/** One block per enabled content type. Sections after the first open with their own hero. */
export function EditableMagazineSplit({ primaryTask, groups }: HomeSectionProps) {
  return (
    <>
      {groups.map((group) => {
        const { key } = group.task
        const isPrimary = key === primaryTask && group.posts.length > 0
        const feature = isPrimary ? null : group.posts[0]
        const grid = group.posts.slice(isPrimary ? 1 + SIDEBAR_SIZE : 1).slice(0, GRID_SIZE)
        const voice = taskPageVoices[key]

        if (!group.posts.length) return <EmptyGroup key={key} group={group} />
        return (
          <div key={key} className={isPrimary ? 'bg-white' : ''}>
            {feature ? (
              <PageHero
                underNav={false}
                heading="h2"
                image={heroImage(feature)}
                fallback={wideCover(key)}
                tag={categoryOf(feature) || kindLabel[key]}
                title={<Link href={hrefOf(key, feature)} className="underline-offset-8 hover:underline hover:decoration-2">{feature.title}</Link>}
                bar={<HeroByline post={feature} task={key} action={<OpenLink href={hrefOf(key, feature)} label="View details" />} />}
              />
            ) : null}
            {grid.length ? (
              <section className={`${dc.shell.section} ${dc.shell.sectionY}`}>
                <SectionHeading title={voice.headline} group={group} />
                <PostGrid posts={grid} task={key} />
              </section>
            ) : null}
          </div>
        )
      })}
    </>
  )
}

function EmptyGroup({ group }: { group: HomeTaskGroup }) {
  const { key, route } = group.task
  const voice = taskPageVoices[key]
  const isPdf = key === 'pdf'
  return (
    <section className={isPdf ? 'bg-white' : ''}>
      <div className={`${dc.shell.section} ${dc.shell.sectionY} grid items-center gap-10 md:grid-cols-2 lg:gap-20`}>
        <div className={`aspect-[16/10] overflow-hidden ${isPdf ? '' : 'md:order-2'}`}>
          <img src={isPdf ? '/brand/cover-1.webp' : '/brand/cover-6.webp'} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div>
          <span className={dc.type.tag}>{kindLabel[key]}</span>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">{voice.headline}</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-[var(--slot4-muted-text)]">{voice.description}</p>
          <p className="mt-4 max-w-md text-base leading-7">{voice.secondaryNote}</p>
          <Link href={route} className={`${dc.button.secondary} mt-8`}>Open {voice.headline}</Link>
        </div>
      </div>
    </section>
  )
}

/** Topics found in the live posts, then every remaining post as a compact list. */
export function EditableTimeCollections({ primaryTask, timeSections, groups }: HomeSectionProps) {
  const topics = new Map<string, { name: string; href: string }>()
  const shown = new Set<string>()
  for (const group of groups) {
    const { key } = group.task
    const lead = key === primaryTask ? 1 + SIDEBAR_SIZE : 1
    group.posts.slice(0, lead + GRID_SIZE).forEach((post) => shown.add(`${key}:${post.slug}`))
    for (const post of group.posts) {
      const name = categoryOf(post)
      if (name && !topics.has(name.toLowerCase())) topics.set(name.toLowerCase(), { name, href: topicHref(key, name) })
    }
  }

  const more = [
    ...groups.flatMap((group) => group.posts.map((post) => ({ task: group.task.key, post }))),
    ...timeSections.flatMap((section) => section.posts.map((post) => ({ task: section.task, post }))),
  ].filter(({ task, post }) => {
    const id = `${task}:${post.slug}`
    if (!post.slug || shown.has(id)) return false
    shown.add(id)
    return true
  }).sort((a, b) => timeOf(b.post) - timeOf(a.post))

  if (!topics.size && !more.length) return null
  return (
    <section className="bg-white">
      <div className={`${dc.shell.section} ${dc.shell.sectionY}`}>
        {topics.size ? (
          <div className="text-center">
            <h2 className={dc.type.sectionTitle}>Browse by topic</h2>
            <TopicList center topics={Array.from(topics.values())} />
          </div>
        ) : null}
        {more.length ? (
          <div className={`mx-auto max-w-4xl ${topics.size ? 'mt-20' : ''}`}>
            <h2 className={`${dc.type.sectionTitle} mb-6`}>More from the library</h2>
            {more.map(({ task, post }) => <ArticleListCard key={`${task}-${post.slug}`} post={post} task={task} href={hrefOf(task, post)} />)}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  const cta = pagesContent.home.cta
  return (
    <section className="border-t border-[var(--editable-border)]">
      <div className={`${dc.shell.section} flex flex-col items-start gap-8 py-14 md:flex-row md:items-center md:justify-between`}>
        <div className="max-w-xl">
          <h2 className="text-3xl leading-tight">{cta.title}</h2>
          <p className="mt-3 text-base leading-7 text-[var(--slot4-muted-text)]">{cta.description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={cta.primaryCta.href} className={dc.button.primary}>{cta.primaryCta.label}</Link>
          <Link href={cta.secondaryCta.href} className={dc.button.secondary}>{cta.secondaryCta.label}</Link>
        </div>
      </div>
    </section>
  )
}

/** The whole homepage, in order. Ads are rendered on the server and passed in. */
export function HomeView({ headerAd, sidebarAd, ...section }: HomeSectionProps & { headerAd?: ReactNode; sidebarAd?: ReactNode }) {
  return (
    <main>
      <EditableHomeHero {...section} />
      <EditableStoryRail {...section} />
      <StreamSlot>{headerAd}</StreamSlot>
      <EditableMagazineSplit {...section} />
      <EditableTimeCollections {...section} />
      <StreamSlot>{sidebarAd}</StreamSlot>
      <EditableHomeCta />
    </main>
  )
}
