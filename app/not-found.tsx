import type { Metadata } from 'next'
import Link from '@/components/localized-link'

export const metadata: Metadata = {
  title: 'Page non trouvée — COLOS SA',
  description: 'Cette page n\'existe pas.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{
        background:
          'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
      }}
    >
      <h1 className="font-serif text-6xl font-bold text-white mb-4">404</h1>
      <p className="text-white/80 text-xl mb-8">Cette page n&apos;existe pas.</p>
      <Link
        href="/"
        className="bg-white text-[#3D006E] font-semibold px-8 py-3 rounded-full hover:bg-purple-50 transition-colors"
      >
        Retour à l&apos;accueil
      </Link>
    </main>
  )
}
