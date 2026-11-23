'use client'

import Link from '@/components/localized-link'
import { useEffect } from 'react'

type ErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log to console in development; swap for Sentry/PostHog capture in production
    console.error('[Global Error Boundary]', error)
  }, [error])

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{
        background:
          'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
      }}
    >
      <h1 className="font-serif text-6xl font-bold text-white mb-4">500</h1>
      <p className="text-white/80 text-xl mb-4">Une erreur inattendue s&apos;est produite.</p>
      <p className="text-white/50 text-sm mb-8">
        {process.env.NODE_ENV === 'development' ? error.message : 'Veuillez réessayer.'}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={reset}
          className="bg-white text-[#3D006E] font-semibold px-8 py-3 rounded-full hover:bg-purple-50 transition-colors"
        >
          Réessayer
        </button>
        <Link
          href="/"
          className="border border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition-colors"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  )
}
