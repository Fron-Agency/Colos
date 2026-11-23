import { matchLocalizedPath, origin } from './localized-routes'

export const campaignFields = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
] as const
const key = 'colos.entrance.v1'
type Entrance = { landing_page: string; referrer: string } & Record<
  (typeof campaignFields)[number],
  string
>
let initial: Entrance | undefined

export function captureEntrance() {
  const url = new URL(window.location.href)
  const campaign = Object.fromEntries(
    campaignFields.map((name) => [
      name,
      (url.searchParams.get(name) ?? '').slice(0, 120),
    ]),
  )
  let previous = initial
  try {
    previous ??= JSON.parse(sessionStorage.getItem(key) ?? 'null')
  } catch {
    /* Storage can be unavailable. */
  }
  if (
    previous &&
    ((!campaign.utm_campaign && !campaign.utm_source) ||
      campaignFields.every((name) => previous[name] === campaign[name]))
  )
    return previous
  const referrer = document.referrer ? new URL(document.referrer).hostname : ''
  initial = {
    ...campaign,
    landing_page: matchLocalizedPath(url.pathname)?.variant.path ?? '/',
    referrer,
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
