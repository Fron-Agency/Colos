// App-facing routing API over the page registry (content/registry). All public paths,
// aliases, metadata, publication status and language alternates come from there.
import { registry } from '../content/registry'
import { locales, type Locale } from '../content/registry/types'
import { catalogueFamily, cataloguePageTypes } from '../content/registry/catalogue'
import {
  absoluteUrl,
  alternatesFor,
  isAvailable,
  origin,
  sitemapEntries,
  toPages,
  type Page,
  type Variant,
} from './registry'

export { origin, absoluteUrl }
export type { Page, Variant }
export const languages = locales
export type Language = Locale

export const pages: Page[] = toPages(registry)

// SEO review mode (never in production, see next.config.ts): drafts are served with noindex.
export const previewDrafts = process.env.NEXT_PUBLIC_SEO_REVIEW === '1'

export function available(page: Page, lang: Language) {
  const v = page.variants[lang]
  return isAvailable(v, previewDrafts) ? v : undefined
}

const byId = new Map(pages.map((page) => [page.id, page]))
export function pageById(id: string) {
  return byId.get(id)
}

const byInternal = new Map(pages.map((page) => [page.internal, page]))
export function pageFor(path: string) {
  return byInternal.get(path)
}

export function isLanguage(value: unknown): value is Language {
  return languages.some((lang) => value === lang)
}

// Internal path (e.g. '/services') -> public path in the given language.
export function localizedHref(href: string, lang: Language): string {
  const [path] = href.split(/[?#]/, 1)
  const page = pageFor(path)
  if (!page) return href
  const v = available(page, lang)
  if (!v) throw new Error(`Missing ${lang} destination for ${page.id}`)
  return v.path + href.slice(path.length)
}

export function matchLocalizedPath(input: string) {
  const normalized = input.replace(/\/+$/, '') || '/'
  // Historically /fr plus a recognized public French path redirected to its unprefixed version.
  const frenchPrefix = normalized === '/fr' || normalized.startsWith('/fr/')
  const lookup = frenchPrefix ? normalized.slice(3) || '/' : normalized
  for (const page of pages) {
    for (const lang of languages) {
      if (frenchPrefix && lang !== 'fr') continue
      const v = available(page, lang)
      if (
        v &&
        (v.path === lookup ||
          v.path === lookup + '/' ||
          (!frenchPrefix && v.aliases.includes(lookup)) ||
          (frenchPrefix && v.aliases.includes(lookup) && lookup.startsWith('/assurances/')))
      ) {
        return { page, path: page.internal, lang, variant: v as Variant }
      }
    }
  }
}

export function alternates(page: Page) {
  return alternatesFor(page)
}

export function sitemap() {
  return sitemapEntries(pages)
}

// Breadcrumb trail in the given language:
// - catalogue products and brokerage services: home > insurance catalogue > page
// - guides, quotes, calculator, local pages: home > insurance catalogue > insurance line > page
// - company, contact, legal and listing pages: home > page
export function breadcrumbTrail(page: Page, lang: Language) {
  const chain: Page[] = []
  if (catalogueFamily(page.id)) chain.push(page)
  else
    for (let p: Page | undefined = page; p && p.id !== 'home'; p = p.parentId ? pageById(p.parentId) : undefined) {
      chain.unshift(p)
      if (chain.length > 5) break
    }
  const home = pageById('home')!
  const hub = pageById('services')!
  if (cataloguePageTypes.includes(page.pageType) && chain[0]?.id !== 'services') chain.unshift(hub)
  chain.unshift(home)
  return chain.flatMap((p) => {
    const v = available(p, lang)
    return v ? [{ id: p.id, name: v.label ?? v.title, path: v.path }] : []
  })
}

// Localized related pages from the registry (published targets only).
export function relatedLinks(page: Page, lang: Language) {
  return page.relatedIds.flatMap((id) => {
    const other = pageById(id)
    const v = other && available(other, lang)
    return v ? [{ id, label: v.label ?? v.title, path: v.path }] : []
  })
}
