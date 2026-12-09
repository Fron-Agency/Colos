// Server only: reads secrets from process.env. Import it from server components only.
import { cache } from 'react'
import { manualGoogleRating } from '../content/company/google-rating'

// The company's Google rating, from one source for the whole site (homepage and every service page).
//
// 1. Google Places API (New), when GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set.
//    Google's Places policies allow storing the place ID indefinitely but not caching other place
//    content (rating, review count) beyond the Service Specific Terms. The default is therefore
//    no cross-request cache: one Place Details call per rendered page, deduplicated within the
//    request. GOOGLE_PLACES_REVALIDATE_SECONDS enables a shared cache only if your own review of
//    the current Google Maps Platform terms allows it.
// 2. Otherwise the manually verified record in content/company/google-rating.ts, until its
//    `reviewBy` date. After that date nothing is shown.
//
// This is a COMPANY rating (COLOS SA on Google). It is never used for a service, a product or the
// calculator, and it is never emitted as AggregateRating markup (self-serving reviews are not
// eligible for Google review rich results).

export type CompanyRating = {
  ratingValue: number
  reviewCount: number
  source: 'google-places-api' | 'manual'
  // Date the numbers were read (YYYY-MM-DD).
  checkedOn: string
  profileUrl?: string
}

const today = () => new Date().toISOString().slice(0, 10)

async function fromPlacesApi(): Promise<CompanyRating | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID
  if (!key || !placeId) return null
  const revalidate = Number(process.env.GOOGLE_PLACES_REVALIDATE_SECONDS ?? 0)
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri',
      },
      ...(revalidate > 0 ? { next: { revalidate } } : { cache: 'no-store' as const }),
      signal: AbortSignal.timeout(2500),
    })
    if (!res.ok) {
      console.warn('[company-rating] Places API answered', res.status)
      return null
    }
    const data = (await res.json()) as { rating?: number; userRatingCount?: number; googleMapsUri?: string }
    if (typeof data.rating !== 'number' || typeof data.userRatingCount !== 'number' || data.userRatingCount < 1) return null
    return {
      ratingValue: data.rating,
      reviewCount: data.userRatingCount,
      source: 'google-places-api',
      checkedOn: today(),
      profileUrl: data.googleMapsUri,
    }
  } catch (error) {
    console.warn('[company-rating] Places API unavailable', (error as Error).message)
    return null
  }
}

function fromManualRecord(now = today()): CompanyRating | null {
  const m = manualGoogleRating
  if (!(m.ratingValue >= 1 && m.ratingValue <= 5) || !(m.reviewCount >= 1)) return null
  if (now > m.reviewBy) return null
  return { ratingValue: m.ratingValue, reviewCount: m.reviewCount, source: 'manual', checkedOn: m.checkedOn, profileUrl: m.profileUrl }
}

export const getCompanyRating = cache(async (): Promise<CompanyRating | null> => {
  return (await fromPlacesApi()) ?? fromManualRecord()
})

export { fromManualRecord as manualCompanyRating }
