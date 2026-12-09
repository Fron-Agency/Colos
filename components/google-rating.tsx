import { getCompanyRating } from '@/lib/company-rating'
import type { Language } from '@/lib/localized-routes'
import s from './google-rating.module.css'

// Company rating of COLOS SA on Google, shared by the homepage and every insurance service page
// (components/insurance-article.tsx and components/landing-article.tsx render it for the
// catalogue's products and services, so future service pages inherit it).
//
// It is always presented as the rating of the COMPANY, never of the page's service, product or
// the calculator, and it produces no structured data (see lib/company-rating.ts).
// Google Maps attribution and the review notice follow the Places API policies.
const copy: Record<Language, { title: string; outOf: string; one: string; many: string; scope: string; notice: string; link: string }> = {
  fr: {
    title: 'Avis Google sur COLOS SA',
    outOf: 'sur 5',
    one: 'avis',
    many: 'avis',
    scope: 'Note globale de l’entreprise COLOS SA, toutes prestations confondues.',
    notice: 'Les avis ne sont pas vérifiés par Google, mais Google recherche et supprime les faux contenus identifiés.',
    link: 'Voir les avis',
  },
  de: {
    title: 'Google-Bewertungen von COLOS SA',
    outOf: 'von 5',
    one: 'Bewertung',
    many: 'Bewertungen',
    scope: 'Gesamtbewertung des Unternehmens COLOS SA für alle Dienstleistungen.',
    notice: 'Die Bewertungen werden nicht von Google überprüft. Google sucht jedoch nach gefälschten Inhalten und entfernt sie, wenn sie erkannt werden.',
    link: 'Bewertungen ansehen',
  },
  en: {
    title: 'Google reviews of COLOS SA',
    outOf: 'out of 5',
    one: 'review',
    many: 'reviews',
    scope: 'Overall rating of the company COLOS SA, across all services.',
    notice: 'Reviews aren’t verified by Google, but Google checks for and removes fake content when it’s identified.',
    link: 'See the reviews',
  },
  it: {
    title: 'Recensioni Google su COLOS SA',
    outOf: 'su 5',
    one: 'recensione',
    many: 'recensioni',
    scope: 'Valutazione complessiva della società COLOS SA, per tutti i servizi.',
    notice: 'Le recensioni non sono verificate da Google, ma Google cerca e rimuove i contenuti falsi quando vengono individuati.',
    link: 'Vedere le recensioni',
  },
}

export async function GoogleRating({ lang, variant = 'page' }: { lang: Language; variant?: 'home' | 'page' }) {
  const rating = await getCompanyRating()
  if (!rating) return null
  const t = copy[lang]
  const number = new Intl.NumberFormat(lang + '-CH', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const score = number.format(rating.ratingValue)
  const count = new Intl.NumberFormat(lang + '-CH').format(rating.reviewCount)
  const fill = Math.max(0, Math.min(100, (rating.ratingValue / 5) * 100))
  return (
    <aside className={`${s.box} ${variant === 'home' ? s.home : ''}`} aria-label={t.title} data-rating-source={rating.source}>
      <div className={s.row}>
        <span className={s.score} aria-hidden="true">{score}</span>
        <span className={s.stars} aria-hidden="true">
          <span className={s.starsBase}>★★★★★</span>
          <span className={s.starsFill} style={{ width: `${fill}%` }}>★★★★★</span>
        </span>
        <span className={s.srOnly}>
          {score} {t.outOf}
        </span>
        <span className={s.count}>
          {count} {rating.reviewCount === 1 ? t.one : t.many}
        </span>
      </div>
      <p className={s.attribution}>
        <strong>COLOS SA</strong>
        <span aria-hidden="true"> · </span>
        <span className={s.google} translate="no">Google Maps</span>
      </p>
      <p className={s.note}>
        {t.scope} {t.notice}
      </p>
      {rating.profileUrl && (
        <a className={s.link} href={rating.profileUrl} target="_blank" rel="noopener noreferrer">
          {t.link} <span aria-hidden="true">↗</span>
        </a>
      )}
    </aside>
  )
}
