// COLOS page registry: the single source of truth for every public page concept.
// See docs/seo/architecture.md. Routing, canonicals, hreflang, sitemap, breadcrumbs,
// hub, footer service links and related links are all derived from these records.

export const locales = ['fr', 'de', 'en', 'it'] as const
export type Locale = (typeof locales)[number]

// French is the unprefixed default; German, English and Italian live under /de/, /en/ and /it/.
export const defaultLocale: Locale = 'fr'

export type SearchIntent =
  | 'informational'
  | 'commercial'
  | 'transactional'
  | 'local'
  | 'problem-solving'
  | 'navigational'

export type PublicationStatus = 'draft' | 'review' | 'approved' | 'published' | 'archived'

export type PageType =
  | 'home'
  | 'hub'
  | 'tool'
  | 'service'
  | 'guide'
  | 'quote'
  | 'local'
  | 'company'
  | 'contact'
  | 'article'
  | 'listing'
  | 'legal'
  | 'utility'

// Who approved a translated variant. `legacy` = live before the registry existed (2026-11-25).
// `ai` = editorial AI review only; owner sign-off is still recommended (validator warning).
export type TranslationReview = 'none' | 'ai' | 'owner' | 'legacy'

export interface LocalizedPage {
  // Public URL path. French has no prefix, German starts with /de/, English with /en/, Italian with /it/.
  // Never change a published path: the validator compares against published-paths.json.
  path: string
  // Full <title>. " | COLOS SA" is appended unless the title already contains "COLOS".
  title: string
  description: string
  // Short name used in breadcrumbs, hub cards, footer and related links.
  label?: string
  status: PublicationStatus
  // `source` = original editorial document in this language; `translation` = localized from another.
  origin: 'source' | 'translation'
  translationReview: TranslationReview
  // Editorial source reference (document code).
  document?: string
  // Long-form body in content/landing/<ref>.ts (e.g. 'car/de'). Without it, the page renders
  // its own component (home, calculator, short service content...).
  body?: string
  // Unpublished long-form body waiting for review. Rendered only in SEO review mode.
  pendingBody?: string
  // Last meaningful content change (YYYY-MM-DD), used as sitemap lastmod.
  updated?: string
  // Time-sensitive content must be reviewed by this date (validator warning afterwards).
  reviewBy?: string
  // Historical paths that permanently redirect (308) to `path`.
  aliases?: string[]
}

export interface PageDefinition {
  // Stable, language-independent ID. Never rename: lead analytics store it.
  id: string
  // App Router path that renders this page (rewrites map public paths onto it).
  internal: string
  pageType: PageType
  // Lead-form category (see lib/health-intents.ts `defaultIntent`).
  category?: string
  // Parent concept for breadcrumbs and hub grouping ('services' = insurance hub).
  parentId?: string
  // Related concepts rendered as localized internal links.
  relatedIds?: string[]
  // Ordering inside the hub/footer (lower first).
  order?: number
  // false = never indexed, never in the sitemap or hreflang (e.g. confirmation page).
  indexable: boolean
  // Default policy: all four locales are published together. A concept may keep an
  // incomplete cluster only with a documented reason (validator otherwise fails).
  partialCluster?: string
  locales: Partial<Record<Locale, LocalizedPage>>
}

export interface LocalizedKeywords {
  primary: string
  secondary: string[]
}

export type PlanOutcome =
  | 'CREATE_NEW_PAGE'
  | 'UPDATE_EXISTING_PAGE'
  | 'MERGE_CANDIDATE'
  | 'MANUAL_REVIEW_REQUIRED'

// Keyword ownership and intent. Script-only (validator, planner, reports), never shipped to the client.
export interface PageSeo {
  id: string
  searchIntent: SearchIntent
  // One owner page per intent group and geographic scope. Translations share the group.
  intentGroup: string
  audience: string
  userObjective: string
  uniqueValue: string
  serviceEvidence?: string
  primaryCta?: string
  customerJourney?: string
  conversionObjective: string
  // 'CH' for national pages, e.g. 'CH-VD:lausanne' for local pages.
  geographicScope: string
  // `preliminary` = linguistic suggestion, not verified with keyword or Search Console data.
  ownership: 'preliminary' | 'verified'
  keywords: Partial<Record<Locale, LocalizedKeywords>>
  // Reviewed overlaps with other concepts (keeps warnings documented, not silenced).
  overlaps?: { with: string; decision: PlanOutcome | 'DISTINCT'; note: string; date: string }[]
}
