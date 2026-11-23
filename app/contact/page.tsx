import { Footer } from '@/components/footer'
import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/contact') }

export default function Contact() {
  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
      <Footer contactPage />
    </main>
  )
}
