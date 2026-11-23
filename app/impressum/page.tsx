import type { Metadata } from 'next'
import { ImpressumContent } from '@/components/impressum-content'

import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/impressum', metadata)
}

const metadata: Metadata = {
  title: 'Mentions Légales — COLOS SA, Courtier Assurance FINMA',
  description:
    "Mentions légales de COLOS SA (CHE-298.621.528), courtier en assurances enregistré FINMA (F01459929), domicilié à Evionnaz, Suisse. Informations réglementaires complètes.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function ImpressumPage() {
  return <ImpressumContent />
}
