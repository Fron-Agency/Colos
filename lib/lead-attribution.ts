import { matchLocalizedPath, origin } from './localized-routes'

export const campaignFields = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
] as const
const key = 'colos.entrance.v1'
type Entrance = { landing_page: string; referrer: string; paid_click?: boolean } & Record<
  (typeof campaignFields)[number],
  string
>
export function acquisitionSource(source: string, medium: string, campaign: string, referrer: string, paid = false) {
  const google = source.toLowerCase() === 'google'
  if (paid || /^(cpc|ppc|paid.*|display|cpm)$/i.test(medium)) return 'paid'
  if (google && /^gbp(?:_|$)/i.test(campaign)) return 'google_business_profile'
  if (medium.toLowerCase() === 'organic') return google ? 'google_organic' : 'other_organic'
  if (source || medium) return 'campaign'
  if (/(^|\.)google\.(ch|com|de|fr|it|co\.uk)$/i.test(referrer)) return 'google_organic'
  if (/(^|\.)(bing\.com|duckduckgo\.com|ecosia\.org|search\.yahoo\.com)$/i.test(referrer)) return 'other_organic'
  return referrer && !/^(www\.)?colos\.ch$/i.test(referrer) ? 'referral' : 'direct'
}

let initial: Entrance | undefined

export function captureEntrance() {
  const url = new URL(window.location.href)
  const campaign = Object.fromEntries(
    campaignFields.map((name) => [
      name,
      (url.searchParams.get(name) ?? '').slice(0, 120),
    ]),
  )
  const paid = ['gclid', 'dclid', 'msclkid', 'gbraid', 'wbraid'].some(name => url.searchParams.has(name))
  let previous = initial
  try {
    const stored = previous ?? JSON.parse(sessionStorage.getItem(key) ?? 'null')
    if (stored && ['landing_page', 'referrer', ...campaignFields].every(name => typeof stored[name] === 'string')) {
      previous = stored
    }
  } catch {
    /* Storage can be unavailable. */
  }
  const referrer = document.referrer ? new URL(document.referrer).hostname : ''
  const newReferral = !initial && !!referrer && referrer !== url.hostname
  if (
    previous && !newReferral &&
    ((!paid && campaignFields.every(name => !campaign[name])) ||
      (paid === !!previous.paid_click && campaignFields.every((name) => previous[name] === campaign[name])))
  )
    return (initial = previous)
  initial = {
    ...campaign,
    landing_page: matchLocalizedPath(url.pathname)?.variant.path ?? '/',
    referrer,
    paid_click: paid,
  } as Entrance
  try {
    sessionStorage.setItem(key, JSON.stringify(initial))
  } catch {
    /* Keep the in-memory entrance. */
  }
  return initial
}

export function submissionContext(
  category: string,
  leadId: string,
  submittedAt: string,
) {
  const entrance = captureEntrance()
  const page = matchLocalizedPath(window.location.pathname)
  return {
    ...entrance,
    lead_id: leadId,
    submitted_at: submittedAt,
    insurance_category: category,
    page_url: origin + (page?.variant.path ?? '/'),
    page_id: page?.page.id ?? 'home',
    locale: (page?.lang ?? 'fr') + '-CH',
  }
}
