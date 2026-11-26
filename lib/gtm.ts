import { acquisitionSource, captureEntrance } from './lead-attribution'
import { insuranceLine } from './health-intents'
import { matchLocalizedPath, previewDrafts } from '@/lib/localized-routes'

export const GTM_ID = 'GTM-PR3MCWS3'

// Production only, and never in SEO review builds (editorial previews must not pollute analytics).
export const gtmEnabled = process.env.NODE_ENV === 'production' && !previewDrafts

// Google Consent Mode v2: everything that stores identifiers is denied until the visitor consents
// (privacy policy, section 8). A consent banner or CMP updates this with gtag('consent', 'update', …).
export const gtmBootstrap = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`

// Client-side event for Tag Manager. Never include contact details or message contents.
export function trackAcquisition(
  event: 'enquiry_cta' | 'enquiry_start' | 'calculator_complete' | 'generate_lead',
  kind: 'calculator' | 'consultation',
  category?: string,
) {
  if (!gtmEnabled || typeof window === 'undefined') return
  const page = matchLocalizedPath(window.location.pathname)
  if (!page) return
  const entrance = captureEntrance()
  const landing = matchLocalizedPath(entrance.landing_page)
  const dimensions = {
    event,
    form_endpoint: kind === 'calculator' ? '/api/quote' : '/api/contact',
    request_kind: kind === 'calculator' ? 'calculator_quote' : 'consultation',
    insurance_category: insuranceLine(kind === 'calculator' ? 'basic-health' : category),
    page_path: page.variant.path,
    page_id: page.page.id,
    locale: page.lang + '-CH',
    landing_page: landing?.variant.path ?? 'unknown',
    lead_source: acquisitionSource(entrance.utm_source, entrance.utm_medium, entrance.utm_campaign, entrance.referrer, entrance.paid_click),
  }
  const w = window as unknown as { dataLayer?: unknown[] }
  try {
    ;(w.dataLayer ??= []).push(dimensions)
  } catch {
    // A blocked tag must never turn an accepted enquiry into a form error.
  }
}
