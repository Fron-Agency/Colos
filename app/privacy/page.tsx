import { PrivacyContent } from '@/components/privacy-content'
import { Footer } from '@/components/footer'
import { localizedMetadata } from '@/lib/request-language'
import { PageStructuredData } from '@/components/structured-data'

export function generateMetadata() { return localizedMetadata('/privacy') }

export default function PrivacyPage() {
  return (
    <>
      <PageStructuredData internal="/privacy" />
      <PrivacyContent />
      <Footer part="links" />
    </>
  )
}
