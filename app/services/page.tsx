import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { SavingsCalculator } from '@/components/savings-calculator'
import { ServicesHero } from '@/components/services-hero'

import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/services', metadata)
}

const metadata: Metadata = {
  title: 'Nos Assurances en Suisse — Santé, Vie, Voiture, Habitation | COLOS SA',
  description:
    "Découvrez toutes nos assurances : santé, vie, voiture, habitation, voyage, juridique et animaux. Solutions personnalisées pour les résidents suisses. Devis gratuit, réponse en 24h.",
  keywords: [
    'assurance santé Suisse',
    'assurance vie Suisse',
    'assurance voiture Suisse',
    'assurance habitation Suisse',
    'assurance voyage Suisse',
    'protection juridique',
    'assurance animaux Suisse',
    'courtier assurance',
  ],
  openGraph: {
    title: 'Nos Assurances en Suisse — COLOS SA',
    description:
      "Santé, vie, voiture, habitation, voyage et plus. Comparez et souscrivez au meilleur prix.",
    type: 'website',
    url: '/services',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nos Assurances en Suisse — COLOS SA',
    description: "Santé, vie, voiture, habitation, voyage et plus. Comparez et souscrivez au meilleur prix.",
  },
}

export default function Services() {

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <ServicesHero />
        <div className="py-24">
          <SavingsCalculator />
        </div>
        <Footer />
    </main>
  )
}
