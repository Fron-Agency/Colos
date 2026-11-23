import LocalizedPage from '@/components/localized-page'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'
import translations from '@/lib/translations'

export function generateMetadata() {
  return localizedMetadata('/')
}

export default async function Home() {
  const lang = await requestLanguage()
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang + '-CH',
    mainEntity: translations[lang].faqSection.items.map(
      ({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      }),
    ),
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />
      <LocalizedPage />
    </>
  )
}
