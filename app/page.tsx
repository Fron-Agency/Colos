import type { Metadata } from 'next'
import LocalizedPage from '@/components/localized-page'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://colos.ch'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

const homepageFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "L'assurance maladie est-elle obligatoire en Suisse ?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Oui, l'assurance maladie de base (LAMal) est obligatoire pour tous les résidents en Suisse. Vous avez 3 mois dès votre arrivée pour vous affilier à une caisse maladie.",
      },
    },
    {
      '@type': 'Question',
      name: 'Comment COLOS SA est-il rémunéré ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "COLOS SA est un courtier en assurances indépendant rémunéré par des commissions versées par les compagnies d'assurance. Notre conseil est gratuit pour vous.",
      },
    },
    {
      '@type': 'Question',
      name: 'COLOS SA est-il agréé par la FINMA ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Oui, COLOS SA (CHE-298.621.528) est enregistrée auprès de la FINMA (Autorité fédérale de surveillance des marchés financiers) sous le numéro F01459929 en tant qu'intermédiaire d'assurance.",
      },
    },
    {
      '@type': 'Question',
      name: 'Quelles assurances proposez-vous en Suisse ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "COLOS SA propose des assurances santé (LAMal et LCA), assurance-vie et 3ème pilier, assurance voiture, assurance habitation, assurance voyage, assurance protection juridique et assurance pour animaux de compagnie.",
      },
    },
    {
      '@type': 'Question',
      name: 'Comment obtenir un devis gratuit ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Utilisez notre calculateur en ligne pour estimer vos primes d'assurance maladie instantanément, ou contactez notre équipe par email à info@colos.ch ou par téléphone au +41 21 552 60 22. Réponse garantie en 24h.",
      },
    },
  ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LocalizedPage />
    </>
  )
}
