import type { Metadata } from 'next'
import LocalizedPage from '@/components/localized-page'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

export default function Page() {
  return <LocalizedPage />
}
