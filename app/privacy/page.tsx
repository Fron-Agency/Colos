import { PrivacyContent } from '@/components/privacy-content'
import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/privacy') }

export default function PrivacyPage() {
  return <PrivacyContent />
}
