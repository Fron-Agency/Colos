import type { Metadata } from 'next'
import ContactSection from "@/components/contact-section"
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Contactez COLOS SA — Devis Gratuit en 24h | Courtier Assurance Suisse',
  description:
    "Contactez notre équipe de courtiers en assurances. Devis gratuit, réponse garantie en 24h. Spécialistes des assurances pour résidents et expatriés en Suisse. Tél : +41 78 605 37 58.",
  keywords: [
    'contact courtier assurance Suisse',
    'devis assurance gratuit',
    'COLOS contact',
    'courtier FINMA',
    'conseil assurance Suisse',
  ],
  openGraph: {
    title: 'Contactez COLOS SA — Devis Gratuit en 24h',
    description:
      "Courtiers experts en assurances suisses. Devis gratuit, conseil personnalisé, réponse en 24h.",
    type: 'website',
    url: '/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contactez COLOS SA — Devis Gratuit en 24h',
    description: "Courtiers experts en assurances suisses. Devis gratuit, conseil personnalisé, réponse en 24h.",
  },
  alternates: {
    canonical: '/contact',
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
        <ContactSection />
        <Footer />
    </main>
  )
}