import LocalizedPage from '@/components/localized-page'
import { GoogleRating } from '@/components/google-rating'
import { PageStructuredData } from '@/components/structured-data'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/')
}

export default async function Home() {
  const lang = await requestLanguage()
  return (
    <>
      <PageStructuredData internal="/" lang={lang} />
      <LocalizedPage reviews={<GoogleRating lang={lang} variant="home" />} />
    </>
  )
}
