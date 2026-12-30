import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'PDF library and business directory',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'PDF library and business directory',
    primaryLinks: [
      { label: 'Home', href: '/' },
      { label: 'PDF Library', href: '/pdf' },
      { label: 'Business Listings', href: '/listing' },
      { label: 'Submit', href: '/create' },
      { label: 'About Us', href: '/about' },
    ],
    actions: {
      primary: { label: 'Contact us', href: '/contact' },
      secondary: { label: 'Submit', href: '/create' },
    },
  },
  footer: {
    tagline: 'PDF library and business directory',
    description: 'PDF publications to read and download, and business listings with the details you need to get in touch.',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'PDF Library', href: '/pdf' },
          { label: 'Business Listings', href: '/listing' },
          { label: 'Search', href: '/search' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About us', href: '/about' },
          { label: 'Contact us', href: '/contact' },
        ],
      },
      {
        title: 'Account',
        links: [
          { label: 'Log in', href: '/login' },
          { label: 'Sign up', href: '/signup' },
          { label: 'Submit content', href: '/create' },
        ],
      },
    ],
    bottomNote: '',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
