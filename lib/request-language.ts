import { headers } from 'next/headers'
import type { Metadata } from 'next'
import { isLanguage, localizedHref } from './localized-routes'
import { languages } from './translations'

export async function requestLanguage() {
  const lang = (await headers()).get('x-colos-language')
  return isLanguage(lang) ? lang : 'fr'
}

export async function localizedMetadata(path: string, metadata: Metadata): Promise<Metadata> {
  const lang = await requestLanguage()
  const canonical = localizedHref(path, lang)
  return {
    ...metadata,
    alternates: {
      canonical,
      languages: Object.fromEntries(languages.map(language => [language, localizedHref(path, language)])),
    },
    ...(metadata.openGraph && { openGraph: { ...metadata.openGraph, url: canonical, locale: `${lang}_CH` } }),
  }
}
