import { notFound } from 'next/navigation'
import { pageFor } from '@/lib/localized-routes'
import { requestLanguage, localizedMetadata } from '@/lib/request-language'
import { coverage } from '@/lib/coverage-content'
import { InsuranceArticle } from '@/components/insurance-article'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  return localizedMetadata('/services/' + (await params).slug)
}
export default async function ServicePage({ params }: Props) {
  const page = pageFor('/services/' + (await params).slug)
  if (!page) notFound()
  const lang = await requestLanguage()
  return (
    <InsuranceArticle
      page={page}
      lang={lang}
      content={coverage[page.id][lang]}
    />
  )
}
