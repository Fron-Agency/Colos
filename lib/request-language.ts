import { headers } from 'next/headers'
import type { Metadata } from 'next'
import {
  absoluteUrl,
  alternates,
  available,
  isLanguage,
  pageFor,
  previewDrafts,
} from './localized-routes'

export async function requestLanguage() {
  const lang = (await headers()).get('x-colos-language')
  return isLanguage(lang) ? lang : 'fr'
}

// `copy` overrides the registry title/description, e.g. for long-form editorial
// copy shown on an existing service page.
export async function localizedMetadata(
  internal: string,
  copy?: { title?: string; description?: string },
): Promise<Metadata> {
  const page = pageFor(internal)
  const lang = await requestLanguage()
  const variant = page && available(page, lang)
  if (!page || !variant) return { robots: { index: false } }
  const base = copy?.title ?? variant.title
  const title = /\bCOLOS\b/.test(base) ? base : base + ' | COLOS SA'
  const description = copy?.description ?? variant.description
  const url = absoluteUrl(variant.path)
  return {
    title,
    description,
    robots: {
      index: page.indexable && variant.published && !previewDrafts,
      follow: page.indexable && !previewDrafts,
    },
    alternates: variant.published
      ? {
          canonical: url,
          languages: page.indexable ? alternates(page) : undefined,
        }
      : undefined,
    openGraph: {
      type: 'website',
      siteName: 'COLOS SA',
      locale: lang + '_CH',
      title,
      description,
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}
