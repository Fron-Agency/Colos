import { notFound } from 'next/navigation'
import { pageFor } from '@/lib/localized-routes'
import { requestLanguage, localizedMetadata } from '@/lib/request-language'
import { coverage } from '@/lib/coverage-content'
import { landingEntry } from '@/content/landing/bodies'
import { InsuranceArticle } from '@/components/insurance-article'
import { LandingArticle } from '@/components/landing-article'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const internal = '/services/' + (await params).slug
  const page = pageFor(internal)
  const entry = page && landingEntry(page.id, await requestLanguage())
  return localizedMetadata(internal, entry)
}
export default async function ServicePage({ params }: Props) {
  const page = pageFor('/services/' + (await params).slug)
  if (!page) notFound()
  const lang = await requestLanguage()
  // Long-form editorial copy where available, otherwise the existing short service content.
  const entry = landingEntry(page.id, lang)
  if (entry) return <LandingArticle page={page} lang={lang} body={entry.body} />
  return (
    <InsuranceArticle
      page={page}
      lang={lang}
      content={coverage[page.id][lang]}
    />
  )
}
