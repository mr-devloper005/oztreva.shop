import { slot4BrandConfig } from '@/editable/theme/brand.config'

const siteName = slot4BrandConfig.siteName

export const pagesContent = {
  home: {
    metadata: {
      title: `${siteName}: PDF library and business listings`,
      description: `Read and download PDF publications and find business listings with location and contact details on ${siteName}.`,
      openGraphTitle: `${siteName}: PDF library and business listings`,
      openGraphDescription: 'Read and download PDF publications, and find business listings with location and contact details.',
      keywords: ['pdf library', 'pdf publications', 'business listings', 'business directory'],
    },
    hero: {
      badge: 'Library and directory',
      title: ['Publications to read,', 'businesses to reach'],
      description: 'PDF documents you can open or download, and business listings with the details you need to get in touch.',
    },
    intro: {
      paragraphs: [
        `${siteName} publishes PDF documents and business listings in one place.`,
      ],
    },
    cta: {
      title: 'Have something to add?',
      description: 'Prepare a publication or a business listing, or write to us with a question.',
      primaryCta: { label: 'Submit content', href: '/create' },
      secondaryCta: { label: 'Contact us', href: '/contact' },
    },
  },
  about: {
    badge: 'About us',
    title: `About ${siteName}`,
    description: `${siteName} brings together a library of PDF publications and a directory of businesses.`,
    paragraphs: [
      'The library holds guides, reports and reference documents. Each one has its own page with a summary and a link to the original file, so you can decide whether it is worth your time before you download it.',
      'The directory holds business listings. Each page shows what the business has shared about itself, such as its location, phone number, email address and website.',
      'Both sections can be filtered by category, and search covers everything on the site.',
    ],
    values: [
      { title: 'PDF Library', description: 'Browse every publication by category.', href: '/pdf' },
      { title: 'Business Listings', description: 'Find a business and its contact details.', href: '/listing' },
      { title: 'Contact us', description: 'Ask a question or request a correction.', href: '/contact' },
    ],
  },
  contact: {
    eyebrow: 'Contact us',
    title: 'How can we help?',
    description: 'Send a message about a publication, a business listing or the site itself.',
    formTitle: 'Send a message',
    topics: [
      { title: 'Publications', body: 'Suggest a document, or report a file that does not open.' },
      { title: 'Business listings', body: 'Ask for a new listing, or correct details on an existing one. Include the page address.' },
      { title: 'Everything else', body: 'Questions about the site, partnerships or advertising.' },
    ],
  },
  search: {
    metadata: {
      title: 'Search',
      description: `Search publications and business listings on ${siteName}.`,
    },
    hero: {
      badge: 'Search',
      title: 'Search the library',
      description: '',
      placeholder: 'Title, topic or keyword',
    },
    resultsTitle: 'Latest posts',
  },
  create: {
    metadata: {
      title: 'Submit content',
      description: `Prepare a publication or business listing for ${siteName}.`,
    },
    locked: {
      badge: 'Submit',
      title: 'Log in to submit content',
      description: 'You need an account to prepare a publication or a business listing.',
    },
    hero: {
      badge: 'Submit',
      title: 'Prepare your content',
      description: 'Choose a type and fill in the details.',
    },
    formTitle: 'Content details',
    submitLabel: 'Save draft',
    successTitle: 'Draft saved in this browser.',
    successNote: 'It is not public yet. To have it published, send us the details from the contact page.',
  },
  auth: {
    login: {
      metadataDescription: `Log in to ${siteName}.`,
      badge: 'Account',
      title: 'Log in',
      description: '',
      formTitle: 'Log in',
      submitLabel: 'Log in',
      noAccount: 'No account matches this email and password. Check them, or create an account.',
      success: 'You are logged in. Taking you to the homepage.',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: `Create an account on ${siteName}.`,
      badge: 'Account',
      title: 'Create an account',
      description: '',
      formTitle: 'Create an account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Your account is ready. Taking you to the homepage.',
      loginCta: 'Log in',
    },
  },
  detailPages: {
    article: { relatedTitle: 'Related Articles', fallbackTitle: 'Article details' },
    listing: { relatedTitle: 'Related Businesses', fallbackTitle: 'Listing details' },
    pdf: { relatedTitle: 'Related Publications', fallbackTitle: 'Publication details' },
    image: { relatedTitle: 'Related Galleries', fallbackTitle: 'Image details' },
    profile: { relatedTitle: 'Related Profiles', fallbackTitle: 'Profile details' },
    classified: { relatedTitle: 'Related Classifieds', fallbackTitle: 'Classified details' },
    sbm: { relatedTitle: 'Related Bookmarks', fallbackTitle: 'Bookmark details' },
  },
} as const
