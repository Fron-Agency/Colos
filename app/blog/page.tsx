import { BlogSection } from '@/components/blog-section'
import { BlogHero } from '@/components/blog-hero'
import { Footer } from '@/components/footer'
import type { Metadata } from 'next'

import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() {
  return localizedMetadata('/blog', metadata)
}

const metadata: Metadata = {
  title: 'Blog Assurance Suisse — Conseils, Actualités & Guides | COLOS SA',
  description:
    "Conseils d'experts sur l'assurance santé, vie, habitation et voyage en Suisse. Guides pratiques, actualités et astuces pour faire les meilleurs choix d'assurance.",
  keywords: [
    'blog assurance Suisse',
    'conseils assurance',
    'guide assurance santé',
    'actualités assurance',
    'assurance vie conseils',
    'COLOS blog',
  ],
  openGraph: {
    title: 'Blog Assurance Suisse — Conseils & Guides | COLOS SA',
    description:
      "Conseils d'experts et guides pratiques sur toutes vos assurances en Suisse.",
    type: 'website',
    url: '/blog',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog Assurance Suisse — Conseils & Guides | COLOS SA',
    description: "Conseils d'experts et guides pratiques sur toutes vos assurances en Suisse.",
  },
}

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
          <BlogSection />
        </div>
        <Footer />
    </main>
  )
}
