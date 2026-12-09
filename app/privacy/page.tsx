import { PrivacyContent } from '@/components/privacy-content'
import { Footer } from '@/components/footer'
import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/privacy') }

export default function PrivacyPage() {
  return (
    <>
      <PrivacyContent />
      <Footer part="links" />
    </>
  )
}
