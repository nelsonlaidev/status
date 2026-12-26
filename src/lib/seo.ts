import { ENV } from '@/env'

export const SITE_NAME = 'Nelson Lai'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630

export const canonical = new URL('/', ENV.SITE_URL).href

const title = `Service Status | ${SITE_NAME}`
const description =
  'Check live availability, response times, 24-hour uptime, and recent incidents for Nelson Lai’s websites and developer tools.'

const image = new URL('/og/image.webp', canonical).href
const alt = 'Nelson Lai service status with an orange waveform on the NL–12 Signal Monitor.'

export function createSeoHead() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: canonical,
    inLanguage: 'en',
    image,
    author: { '@type': 'Person', name: SITE_NAME, url: 'https://nelsonlai.dev/' },
  }

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: image },
      { property: 'og:image:type', content: 'image/webp' },
      { property: 'og:image:width', content: String(OG_IMAGE_WIDTH) },
      { property: 'og:image:height', content: String(OG_IMAGE_HEIGHT) },
      { property: 'og:image:alt', content: alt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@nelsonlaidev' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: alt },
    ],
    links: [{ rel: 'canonical', href: canonical }],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }],
  }
}
