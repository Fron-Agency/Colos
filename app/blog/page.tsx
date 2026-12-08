import { BlogSection } from '@/components/blog-section'
import { BlogHero } from '@/components/blog-hero'
import { Footer } from '@/components/footer'
import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/blog') }

export default function Blog() {
  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <BlogHero />
        <div className="py-24">
          <BlogSection articles />
        </div>
        <Footer />
    </main>
  )
}
