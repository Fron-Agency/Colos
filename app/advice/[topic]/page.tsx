import { notFound } from 'next/navigation'
import { headers } from 'next/headers'
import { available, pageFor } from '@/lib/localized-routes'
import { landingEntry } from '@/content/landing/bodies'
import { requestLanguage, localizedMetadata } from '@/lib/request-language'
import { LandingArticle } from '@/components/landing-article'

type Props = { params: Promise<{ topic: string }> }

export async function generateMetadata({ params }: Props) {
  return localizedMetadata('/advice/' + (await params).topic)
}
// Structured SEO landing pages (content/landing). Only reachable through their public,
// localized path; the variant status in manifest.ts decides whether it is served.
export default async function GuidePage({ params }: Props) {
  const { topic } = await params
  const lang = await requestLanguage()
  const page = pageFor('/advice/' + topic)
  const entry = landingEntry(topic, lang)
  if (
    !page ||
    !available(page, lang) ||
    !entry ||
    (await headers()).get('x-colos-page') !== topic
  )
    notFound()
  return <LandingArticle page={page} lang={lang} body={entry.body} />
}
