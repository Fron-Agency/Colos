import type { Metadata } from 'next'
import Link from 'next/link'
import { requestLanguage } from '@/lib/request-language'

// The 404 renders in the language of the requested path prefix (set by proxy.ts).
const copy = {
  fr: ['Cette page n’existe pas.', 'Retour à l’accueil', '/'],
  de: ['Diese Seite existiert nicht.', 'Zur Startseite', '/de/'],
  en: ['This page does not exist.', 'Back to the homepage', '/en/'],
  it: ['Questa pagina non esiste.', 'Torna alla pagina iniziale', '/it/'],
} as const

export const metadata: Metadata = {
  title: '404 — COLOS SA',
  robots: { index: false, follow: false },
}

export default async function NotFound() {
  const [text, back, home] = copy[await requestLanguage()]
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{
        background:
          'linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)',
      }}
    >
      <h1 className="font-serif text-6xl font-bold text-white mb-4">404</h1>
      <p className="text-white/80 text-xl mb-8">{text}</p>
      <Link
        href={home}
        className="bg-white text-[#3D006E] font-semibold px-8 py-3 rounded-full hover:bg-purple-50 transition-colors"
      >
        {back}
      </Link>
    </main>
  )
}
