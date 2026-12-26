import { Readable } from 'node:stream'

import { createFileRoute } from '@tanstack/react-router'
import { ErrorLevel, SitemapStream, streamToPromise } from 'sitemap'

import { canonical } from '@/lib/seo'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const stream = new SitemapStream({
          level: ErrorLevel.THROW,
          xmlns: { news: false, video: false, xhtml: false, image: false },
        })

        const xml = await streamToPromise(Readable.from([{ url: canonical }]).pipe(stream))

        return new Response(xml.toString(), {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
