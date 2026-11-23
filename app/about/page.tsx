import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer";
import { pageFor } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/about') }

export default async function About() {
  const lang = await requestLanguage()
  const copy = pageFor('/about')!.variants[lang]!
  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <div className="max-w-4xl mx-auto px-6 pt-36 pb-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4 text-balance">
            {copy.title}
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            {copy.description}
          </p>
        </div>
        <div className="py-24">
          <BlogSection />
        </div>
        <Footer />
    </main>
  )
}
