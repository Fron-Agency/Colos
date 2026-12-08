# SEO architecture

COLOS SA is a Swiss insurance broker covering health, car, household, private liability, life and pension, legal protection, travel and pet insurance. The health premium calculator is one conversion tool for health insurance only. Every other line uses the request form, which asks a few questions per line.

## Languages and URLs

| Language | Locale | Prefix | Example |
|---|---|---|---|
| French (default) | fr-CH | none | `https://colos.ch/changer-caisse-maladie` |
| German | de-CH | `/de/` | `https://colos.ch/de/krankenkasse-wechseln` |
| English | en-CH | `/en/` | `https://colos.ch/en/switch-health-insurance` |
| Italian | it-CH | `/it/` | `https://colos.ch/it/cambiare-cassa-malati` |

- There are exactly four languages. Italian was removed on 2026-11-26 and re-added on 2026-12-03 (AI-reviewed translations, owner sign-off pending).
- There is no `/fr/` edition. Legacy `/fr/...` paths redirect (308) to the unprefixed path.
- The canonical origin is `https://colos.ch`: HTTPS, no www.
- Slugs are localized and do not need matching folder structures.
- Trailing slashes are used only for the locale roots `/de/`, `/en/` and `/it/`; every other path has none.
- The URL decides the language. `proxy.ts` resolves it and passes it to the server as `x-colos-language`.
  - No cookies, localStorage, browser language or geolocation are used.
  - Nobody is redirected away from the language they requested.

## The page registry (single source of truth)

```
content/registry/
  types.ts                 PageDefinition, LocalizedPage, PageSeo
  pages/<page-id>.ts       one file per page concept: `page` (routing/metadata) + `seo` (keyword ownership)
  index.ts                 GENERATED: client-safe list of `page` exports
  seo-index.ts             GENERATED: script-only list of `seo` exports
  published-paths.json     lock of published paths (slug stability)
content/landing/
  <folder>/<fr|de|en>.ts   long-form bodies (LandingBody)
  index.ts                 GENERATED: bodies keyed '<folder>/<locale>'
```

Everything below is derived from the registry, through `lib/registry.ts` (pure helpers) and `lib/localized-routes.ts` (the app API):

| Output | Where |
|---|---|
| Public path → internal route (rewrites) | `next.config.ts` |
| Aliases → 308, language header, noindex for drafts | `proxy.ts` |
| Canonical, hreflang (fr-CH/de-CH/en-CH + x-default = FR), robots, OG | `lib/request-language.ts` → `localizedMetadata()` |
| Sitemap | `app/sitemap.ts` → `sitemapEntries()` |
| Language switcher (exact equivalent page, unavailable languages not offered) | `components/app-shell.tsx` |
| Breadcrumbs (products/services: home › catalogue › page; guides, quotes, calculator: home › catalogue › line › page; company/legal/blog: home › page) | `breadcrumbTrail()` |
| Related links | `relatedIds` → `relatedLinks()` |
| Insurance catalogue (35 families in 6 categories) | `content/registry/catalogue.ts` → `app/services/page.tsx` |
| Page classification (ARCH-001 types) and header active section | `architectureType()`, `navigationSection()` in `content/registry/catalogue.ts` |
| Blog index: published informational guides only + empty article state | `components/blog-section.tsx` |
| Footer service links | `components/footer.tsx` → `pageType: 'service'` by `order` |
| Long-form body | `lib/landing.ts` → `landingBody()` |

Page IDs are stable and must never be renamed: lead analytics store them (`LeadConversion.pageId`). Some repo IDs differ from the names used in the brief: `health-newborn` (brief: health-baby), `health-franchise` (brief: health-deductible), `legal` (brief: legal-notice) and `services` (brief: insurance-hub).

## Insurance catalogue and page classification

`content/registry/catalogue.ts` is the single classification source. It lists the 35 canonical
families (37 approved concepts: P05 complementary medicine is represented on the P02 card, P24
assistance abroad on the P23 card) in six categories: health and family, mobility and property,
pension and life, leisure and travel, business, brokerage services. Held requirements (P34, P35,
S02, F01) are deliberately absent.

- Every catalogue family is a `pageType: 'service'` page published in all four languages
  (validator: `CATALOGUE_*` errors; a new service page outside the catalogue raises
  `SERVICE_NOT_IN_CATALOGUE`). Add a new family here in the same change that publishes it.
- The architecture type of a page (`HOMEPAGE`, `INSURANCE_PRODUCT`, `INFORMATIONAL_GUIDE`, ...)
  comes from the catalogue membership and the registry page type, never from the URL: many
  commercial URLs have no `/services/` prefix.
- The blog index lists only `INFORMATIONAL_GUIDE` pages and shows an honest empty state until real
  articles exist. Products, services, the calculator and quote pages are never blog entries.
- `npm run seo:check` verifies catalogue coverage (35/35 per language), blog separation,
  BreadcrumbList on families and that every indexable URL has an incoming internal link.
  `npm run seo:architecture` writes the classification and GSC priority register to
  `docs/seo/reports/architecture/` from the crawl reports.

## Publication model

- **Status:**
  - `status: 'published'` serves the variant, makes it indexable and adds it to the sitemap and hreflang.
  - `draft` variants return 404 in production.
  - In SEO review mode (`NEXT_PUBLIC_SEO_REVIEW=1`, forbidden on Vercel production), drafts render with noindex.
- **Translation review:** `translationReview` is `none`, `ai`, `owner` or `legacy`.
  - A published translation with `none` is blocked.
  - `ai` produces an owner-sign-off warning.
- **Complete clusters:** a concept publishes in all four languages together. An exception needs a documented `partialCluster` reason; today only the two held quote pages have one.
- **Slug stability:** `published-paths.json` locks every published path.
  - Changing a published slug fails validation.
  - An approved migration keeps the old path in `aliases` (308) and runs `npm run seo:validate -- --update-lock`.

## Redirects and status codes

- `http://` → `https://` (308) is handled in `proxy.ts`.
- `www.colos.ch` → apex (308) is also in `proxy.ts`, but it only works once a DNS record exists for www. On 2026-11-25 it returned NXDOMAIN, so this is an external action.
- Aliases redirect with one 308 hop. There are no chains.
- Unknown paths, internal `/advice/*` routes, drafts and unknown `/it/...` paths return a real 404. The 404 page is noindex and uses the language of the path prefix.
- `lib/retired-routes.ts` returns 410 for retired URLs. It is currently empty.
