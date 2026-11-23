import { ImpressumContent } from '@/components/impressum-content'
import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/impressum') }

export default function ImpressumPage() {
  return <ImpressumContent />
}
