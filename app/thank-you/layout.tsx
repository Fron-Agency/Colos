import { localizedMetadata } from '@/lib/request-language'
export function generateMetadata() {
  return localizedMetadata('/thank-you')
}
export default function ConfirmationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
