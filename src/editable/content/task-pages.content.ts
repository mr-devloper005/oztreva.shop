import type { TaskKey } from '@/lib/site-config'

export type TaskPageVoice = {
  /** Sidebar heading */
  eyebrow: string
  /** Section name used as page and section title */
  headline: string
  description: string
  filterLabel: string
  /** Shown when the section has no posts */
  secondaryNote: string
  chips: string[]
}

export const taskPageVoices = {
  article: {
    eyebrow: 'Our Latest Articles',
    headline: 'Articles',
    description: 'Guides, explainers and stories.',
    filterLabel: 'Filter articles by category',
    secondaryNote: 'No articles are published yet.',
    chips: [],
  },
  classified: {
    eyebrow: 'Our Latest Classifieds',
    headline: 'Classifieds',
    description: 'Offers, jobs and announcements.',
    filterLabel: 'Filter classifieds by category',
    secondaryNote: 'No classifieds are published yet.',
    chips: [],
  },
  sbm: {
    eyebrow: 'Our Latest Bookmarks',
    headline: 'Bookmarks',
    description: 'Links and references worth keeping.',
    filterLabel: 'Filter bookmarks by category',
    secondaryNote: 'No bookmarks are published yet.',
    chips: [],
  },
  profile: {
    eyebrow: 'Our Latest Profiles',
    headline: 'Profiles',
    description: 'People and organisations.',
    filterLabel: 'Filter profiles by category',
    secondaryNote: 'No profiles are published yet.',
    chips: [],
  },
  pdf: {
    eyebrow: 'Our Latest Publications',
    headline: 'PDF Library',
    description: 'Guides, reports and reference documents to read online or download as PDF.',
    filterLabel: 'Filter publications by category',
    secondaryNote: 'No publications are available yet. New documents appear here as soon as they are published.',
    chips: [],
  },
  listing: {
    eyebrow: 'Our Latest Listings',
    headline: 'Business Listings',
    description: 'Businesses and services, with the location and contact details they have shared.',
    filterLabel: 'Filter businesses by category',
    secondaryNote: 'No businesses are listed yet. New listings appear here as soon as they are published.',
    chips: [],
  },
  image: {
    eyebrow: 'Our Latest Galleries',
    headline: 'Galleries',
    description: 'Photo stories and image collections.',
    filterLabel: 'Filter galleries by category',
    secondaryNote: 'No galleries are published yet.',
    chips: [],
  },
} satisfies Record<TaskKey, TaskPageVoice>
