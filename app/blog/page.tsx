import { BlogSection } from '@/components/blog-section'
import { Footer } from '@/components/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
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
  alternates: {
    canonical: '/blog',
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
        <div className="max-w-4xl mx-auto px-6 pt-36 pb-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4 text-balance">
            Le <span className="italic brand-gradient-text">Blog</span> Assurance Suisse
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Conseils d&apos;experts, guides pratiques et actualités sur l&apos;assurance santé, vie, habitation et voyage en Suisse.
          </p>
        </div>
        <div className="py-24">
          <BlogSection />
        </div>
        <Footer />
    </main>
  )
}