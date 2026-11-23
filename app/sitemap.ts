import type { MetadataRoute } from 'next'
import { localizedHref } from '@/lib/localized-routes'
import { languages } from '@/lib/translations'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

// Update these dates whenever the corresponding page content changes.
// Do NOT use `new Date()` — that causes Google to re-crawl every page on
// every deploy, wasting crawl budget on unchanged content.
const DATES = {
  homepage: '2026-11-21',
  services: '2026-06-25',
  servicePages: '2026-06-25',
  calculator: '2026-06-01',
  about: '2026-06-01',
  blog: '2026-06-01',
  contact: '2026-06-01',
  legal: '2026-05-01',
}

const serviceSlug = [
  'assurance-sante',
  'assurance-vie',
  'assurance-protection-juridique',
  'assurance-habitation',
  'assurance-voyage',
  'assurance-animaux',
  'assurance-voiture',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePages: MetadataRoute.Sitemap = serviceSlug.map((slug) => ({
    url: `${siteUrl}/services/${slug}`,
    lastModified: new Date(DATES.servicePages),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const pages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(DATES.homepage),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: new Date(DATES.services),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    ...servicePages,
    {
      url: `${siteUrl}/calculator`,
      lastModified: new Date(DATES.calculator),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(DATES.about),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(DATES.blog),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(DATES.contact),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    },
    {
      url: `${siteUrl}/impressum`,
      lastModified: new Date(DATES.legal),
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date(DATES.legal),
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
  ]
  return pages.flatMap(page => {
    const path = new URL(page.url).pathname
    const urls = Object.fromEntries(languages.map(lang => [lang, new URL(localizedHref(path, lang), siteUrl).href]))
    return languages.map(lang => ({ ...page, url: urls[lang], alternates: { languages: urls } }))
  })
}
