import type { Metadata } from 'next'
import { PrivacyContent } from '@/components/privacy-content'

import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/privacy', metadata)
}

const metadata: Metadata = {
  title: 'Politique de confidentialité — COLOS SA',
  description: 'Comment COLOS SA collecte, utilise et protège vos données personnelles.',
}

export default function PrivacyPage() {
  return <PrivacyContent />
}
