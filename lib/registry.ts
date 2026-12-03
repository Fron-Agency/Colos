// Pure helpers over page definitions. Shared by the app (lib/localized-routes.ts) and the
// SEO scripts (scripts/seo), which pass fixture registries in tests. No data imports here.
import {
  defaultLocale,
  locales,
  type Locale,
  type PageDefinition,
  type PageType,
} from '../content/registry/types'

export const origin = 'https://colos.ch'

export type Variant = {
  path: string
  title: string
  description: string
  label?: string
  published: boolean
  aliases: string[]
  updated?: string
  reviewBy?: string
  body?: string
  pendingBody?: string
}

export type Page = {
  id: string
  internal: string
  pageType: PageType
  indexable: boolean
  category?: string
  parentId?: string
  relatedIds: string[]
  order?: number
  variants: Partial<Record<Locale, Variant>>
}

export function toPages(definitions: readonly PageDefinition[]): Page[] {
  return definitions.map((def) => {
    const variants: Page['variants'] = {}
    for (const lang of locales) {
      const loc = def.locales[lang]
      if (!loc) continue
      variants[lang] = {
        path: loc.path,
        title: loc.title,
        description: loc.description,
        label: loc.label,
        published: loc.status === 'published',
        aliases: loc.aliases ?? [],
        updated: loc.updated,
        reviewBy: loc.reviewBy,
        body: loc.body,
        pendingBody: loc.pendingBody,
      }
    }
    return {
      id: def.id,
      internal: def.internal,
      pageType: def.pageType,
      indexable: def.indexable,
      category: def.category,
      parentId: def.parentId,
      relatedIds: def.relatedIds ?? [],
      order: def.order,
      variants,
    }
  })
}

// Canonical absolute URL. The root is written without a slash, as Next.js renders canonicals.
export function absoluteUrl(path: string) {
  return path === '/' ? origin : origin + path
}

export function isAvailable(v: Variant | undefined, preview = false): v is Variant {
  return !!v && (v.published || preview)
}

// Reciprocal hreflang cluster: every published locale of the same page ID, plus x-default
// (the French variant). Built from the page ID, never from path string replacement.
export function alternatesFor(page: Page): Record<string, string> {
  const urls: Record<string, string> = {}
  if (!page.indexable) return urls
  for (const lang of locales) {
    const v = page.variants[lang]
    if (v?.published) urls[lang + '-CH'] = absoluteUrl(v.path)
  }
  const fallback = page.variants[defaultLocale]
  if (fallback?.published) urls['x-default'] = absoluteUrl(fallback.path)
  return urls
}

// Sitemap: published, indexable variants only. lastmod only where a content date is recorded.
export function sitemapEntries(pages: readonly Page[]) {
  return pages
    .filter((page) => page.indexable)
    .flatMap((page) =>
      locales.flatMap((lang) => {
        const v = page.variants[lang]
        if (!v?.published) return []
        return [v.updated ? { url: absoluteUrl(v.path), lastModified: v.updated } : { url: absoluteUrl(v.path) }]
      }),
    )
}

export function localeOfPath(path: string): Locale {
  if (path === '/de' || path.startsWith('/de/')) return 'de'
  if (path === '/en' || path.startsWith('/en/')) return 'en'
  if (path === '/it' || path.startsWith('/it/')) return 'it'
  return defaultLocale
}
