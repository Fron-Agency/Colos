import { headers } from 'next/headers'
import type { Metadata } from 'next'
import {
  alternates,
  available,
  isLanguage,
  origin,
  pageFor,
  previewDrafts,
} from './localized-routes'

export async function requestLanguage() {
  const lang = (await headers()).get('x-colos-language')
  return isLanguage(lang) ? lang : 'fr'
}

export async function localizedMetadata(internal: string): Promise<Metadata> {
  const page = pageFor(internal)
  const lang = await requestLanguage()
  const variant = page && available(page, lang)
  if (!page || !variant) return { robots: { index: false } }
  const title = variant.title.endsWith('COLOS SA')
    ? variant.title
    : variant.title + ' | COLOS SA'
  const url = origin + variant.path
  return {
    title,
    description: variant.description,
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
      description: variant.description,
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: variant.description,
    },
  }
}
