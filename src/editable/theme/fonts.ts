import { Lora, Montserrat } from 'next/font/google'

// Self-hosted at build time. The site CSP only allows same-origin styles and
// fonts, so a Google Fonts @import would be blocked by the browser.
export const displayFont = Lora({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
})

export const uiFont = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
})
