import { notFound } from 'next/navigation'
import { headers } from 'next/headers'
import { available, pageFor } from '@/lib/localized-routes'
import { guides } from '@/lib/advice-content'
import { requestLanguage, localizedMetadata } from '@/lib/request-language'
import { InsuranceArticle } from '@/components/insurance-article'

type Props = { params: Promise<{ topic: string }> }

export async function generateMetadata({ params }: Props) {
  return localizedMetadata('/advice/' + (await params).topic)
}
export default async function GuidePage({ params }: Props) {
  const { topic } = await params
  const lang = await requestLanguage()
  const page = pageFor('/advice/' + topic)
  const content = guides.find((guide) => guide.id === topic)?.editions[lang]
  if (
    !page ||
    !available(page, lang) ||
    !content ||
    (await headers()).get('x-colos-page') !== topic
  )
    notFound()
  return <InsuranceArticle page={page} lang={lang} content={content} />
}
