import Homepage from '@/components/homepage'
import { findGuide, guideMetadata } from '@/components/insurance-guide'

const homepage = findGuide('/')!
export const metadata = guideMetadata(homepage)

export default function Page() {
  return <Homepage lang="fr" />
}
