import type { Metadata } from 'next'
import { Footer } from '@/components/footer'

const title = 'Contacter COLOS SA | Conseil en assurances en Suisse'
const description = 'Contactez COLOS SA pour parler de vos assurances, faire examiner une couverture ou demander un conseil personnalisé. Téléphone : +41 21 552 60 22.'

import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/contact', metadata)
}

const metadata: Metadata = {
  title,
  description,
  keywords: [
    'contact courtier assurance Suisse',
    'COLOS contact',
    'courtier FINMA',
    'conseil assurance Suisse',
  ],
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export default function Contact() {
  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
      <Footer contactPage />
    </main>
  )
}
