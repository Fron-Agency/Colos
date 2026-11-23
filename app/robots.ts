import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { origin, previewDrafts } from '@/lib/localized-routes'

export default async function robots(): Promise<MetadataRoute.Robots> {
  if ((await headers()).get('host') !== 'colos.ch' || previewDrafts)
    return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/dp/'] },
      { userAgent: ['AhrefsBot', 'MJ12bot', 'DotBot'], disallow: '/' },
    ],
    sitemap: origin + '/sitemap.xml',
  }
}
