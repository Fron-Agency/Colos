import type { Metadata } from 'next'
import Link from 'next/link'
import { cx, s } from '@/components/interior/ui'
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
    <main className={cx(s.scope, s.root)}>
      <div className={s.wrap}>
        <div className={cx(s.empty, s.notFound)}>
          <div>
            <span className={s.eyebrow}>404</span>
            <h1 className={s.h2}>{text}</h1>
            <Link href={home} className={s.btn}>
              {back}
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
