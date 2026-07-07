import type { Metadata } from 'next'
import { PrivacyContent } from '@/components/privacy-content'

export const metadata: Metadata = {
  title: 'Politique de confidentialité — COLOS SA',
  description: 'Comment COLOS SA collecte, utilise et protège vos données personnelles.',
  alternates: {
    canonical: '/privacy',
  },
}

export default function PrivacyPage() {
  return <PrivacyContent />
}
