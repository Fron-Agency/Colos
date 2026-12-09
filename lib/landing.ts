import { bodies } from '../content/landing'
import { previewDrafts, type Language, type Page } from './localized-routes'

// Long-form body for a page variant, as referenced in the registry (content/registry/pages).
// `pendingBody` (an unpublished long-form draft for a live page) renders only in SEO review mode.
export function landingBody(page: Page, lang: Language) {
  const v = page.variants[lang]
  if (!v) return undefined
  const ref = (previewDrafts && v.pendingBody) || v.body
  return ref ? bodies[ref] : undefined
}
