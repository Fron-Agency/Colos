import { ImpressumContent } from '@/components/impressum-content'
import { Footer } from '@/components/footer'
import { localizedMetadata } from '@/lib/request-language'
import { PageStructuredData } from '@/components/structured-data'

export function generateMetadata() { return localizedMetadata('/impressum') }

export default function ImpressumPage() {
  return (
    <>
      <PageStructuredData internal="/impressum" />
      <ImpressumContent />
      <Footer part="links" />
    </>
  )
}
