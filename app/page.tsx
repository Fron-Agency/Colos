import type { Metadata } from 'next'
import LocalizedPage from '@/components/localized-page'
import translations from '@/lib/translations'
import { localizedMetadata } from '@/lib/request-language'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'
const title = 'Courtier en assurances en Suisse | COLOS SA'
const description = 'COLOS SA vous accompagne dans la compréhension et l’examen de vos assurances en Suisse. Maladie, voiture, ménage et prévoyance : demandez un contact personnalisé.'

export function generateMetadata() {
  return localizedMetadata('/', metadata)
}

const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/',
    locale: 'fr_CH',
    siteName: 'COLOS',
  },
}

const homepageFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'fr-CH',
  mainEntity: translations.fr.faqSection.items.map(({ question, answer, link }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: link ? `${answer} ${link.label}` : answer,
    },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Accueil',
      item: siteUrl,
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LocalizedPage />
    </>
  )
}
