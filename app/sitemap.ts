import type { MetadataRoute } from 'next'

import { guidePaths } from '@/lib/guide-routes'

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

  return [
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
    ...[...guidePaths.filter(path => path !== '/'), '/en'].map(path => ({
      url: siteUrl + path,
      lastModified: new Date(DATES.homepage),
    })),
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
}
