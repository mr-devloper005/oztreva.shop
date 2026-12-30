'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
import { BookOpen, MapPin } from 'lucide-react'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { PostImage } from '@/editable/cards/PostImage'
import { authorOf, dateOf, locationOf, readMinutes } from '@/editable/cards/post-view'

type PageHeroProps = {
  title: ReactNode
  tag?: string
  tagHref?: string
  intro?: string
  image?: string
  fallback?: string
  /** Content of the translucent strip along the bottom of the photo. */
  bar?: ReactNode
  /** Shown above the tag, e.g. a business logo. */
  emblem?: ReactNode
  size?: 'full' | 'compact'
  heading?: 'h1' | 'h2'
  /** True when the navbar sits on top of this hero. */
  underNav?: boolean
}

export function PageHero({ title, tag, tagHref, intro, image, fallback = '/brand/hero-teal.webp', bar, emblem, size = 'compact', heading: Heading = 'h1', underNav = true }: PageHeroProps) {
  const full = size === 'full'
  return (
    <section className={`on-dark relative isolate flex flex-col bg-[var(--slot4-dark-bg)] text-white ${full ? 'min-h-[620px] lg:min-h-[780px]' : 'min-h-[400px] lg:min-h-[480px]'}`}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <PostImage src={image} fallback={fallback} minWidth={700} eager={underNav} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#06181c]/45" />
        {underNav ? <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#06181c]/60 to-transparent" /> : null}
      </div>

      <div className={`mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pb-14 text-center sm:px-6 ${underNav ? 'pt-32 lg:pt-36' : 'pt-14'}`}>
        {emblem}
        {tag ? (tagHref ? <Link href={tagHref} className={`${dc.type.tag} transition-colors hover:bg-[#b90505]`}>{tag}</Link> : <span className={dc.type.tag}>{tag}</span>) : null}
        <Heading className={`mt-6 max-w-4xl [overflow-wrap:anywhere] ${full ? dc.type.heroTitle : 'text-balance text-4xl leading-[1.15] sm:text-5xl lg:text-6xl'}`}>{title}</Heading>
        {intro ? <p className="mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">{intro}</p> : null}
      </div>

      {bar ? (
        <div className="bg-[#0a1315]/60 backdrop-blur-md">
          <div className={`${dc.shell.section} py-6 lg:flex lg:min-h-[132px] lg:items-center`}>
            <div className="w-full">{bar}</div>
          </div>
        </div>
      ) : null}
      <span aria-hidden="true" className={`absolute left-1/2 top-full -translate-x-1/2 border-x-[13px] border-t-[11px] border-x-transparent ${bar ? 'border-t-[#22343a]' : 'border-t-[var(--slot4-dark-bg)]'} z-10`} />
    </section>
  )
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('')
}

/** Author and date on the left, reading time in the middle, action on the right. */
export function HeroByline({ post, task, action }: { post: SitePost; task: TaskKey; action?: ReactNode }) {
  const author = authorOf(post)
  const date = dateOf(post)
  return (
    <div className="grid items-center gap-5 sm:grid-cols-3">
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-base font-bold">{initials(author)}</span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">By {author}</p>
          {date ? <p className="mt-1 text-sm text-white/85">{date}</p> : null}
        </div>
      </div>
      <PostMeta post={post} task={task} className="text-white sm:justify-center" />
      <div className="flex sm:justify-end">{action}</div>
    </div>
  )
}

/** Location for businesses, reading time for everything else. */
export function PostMeta({ post, task, className = '' }: { post: SitePost; task: TaskKey; className?: string }) {
  const location = task === 'listing' || task === 'classified' ? locationOf(post) : ''
  const minutes = readMinutes(post)
  if (!location && !minutes) return null
  const Icon = location ? MapPin : BookOpen
  return (
    <p className={`flex items-center gap-2 text-xs font-bold ${className}`}>
      <Icon className="h-4 w-4 shrink-0 text-[var(--slot4-accent)]" aria-hidden="true" />
      {location ? <span className="line-clamp-1">{location}</span> : <span className="uppercase">{minutes} min read</span>}
    </p>
  )
}
