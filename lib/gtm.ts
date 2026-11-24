import { previewDrafts } from '@/lib/localized-routes'

export const GTM_ID = 'GTM-5WP6LD5B'

// Production only, and never in SEO review builds (editorial previews must not pollute analytics).
export const gtmEnabled = process.env.NODE_ENV === 'production' && !previewDrafts

// Google Consent Mode v2: everything that stores identifiers is denied until the visitor consents
// (privacy policy, section 8). A consent banner or CMP updates this with gtag('consent', 'update', …).
export const gtmBootstrap = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`

// Client-side event for Tag Manager. Never include contact details or message contents.
export function pushDataLayer(event: Record<string, string>) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { dataLayer?: unknown[] }
  ;(w.dataLayer ??= []).push(event)
}
