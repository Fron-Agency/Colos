import type { Metadata } from 'next'
import { ImpressumContent } from '@/components/impressum-content'

export const metadata: Metadata = {
  title: 'Mentions Légales — COLOS SA, Courtier Assurance FINMA',
  description:
    "Mentions légales de COLOS SA (CHE-298.621.528), courtier en assurances enregistré FINMA (F01459929), domicilié à Evionnaz, Suisse. Informations réglementaires complètes.",
  alternates: {
    canonical: '/impressum',
  },
  robots: {
    index: true,
    follow: false,
  },
}

export default function ImpressumPage() {
  return <ImpressumContent />
}
