# COLOS V9 — P0 architecture correction: final report

Date: 2026-12-08 · Base commit: `12f9316` (main, clean at start) · Owner instruction: no branch, no commit, no push.

## Release status

| Item | Status |
|---|---|
| Production commit SHA | **None.** Changes are uncommitted in the working tree on `main` for owner review. |
| Vercel deployment | **Not deployed.** Pushing is the owner's step; the post-deployment checks below remain to be run. |
| Verification performed | Production build (`next build` + `next start`) crawled with `npm run seo:check` (all checks passed), plus a read-only baseline crawl of current production (https://colos.ch). |

After the owner pushes and Vercel deploys, run:

```
npm run seo:check -- --base=https://colos.ch
```

The expected result is 0 failures except the known `www.colos.ch` DNS failure. Then record the deployed SHA here.

## Inventory (ARCH-001, ARCH-007)

- Sitemap: **206 canonical URLs**, unchanged. FR 52, DE 52, EN 51, IT 51. That is 51 four-language families plus 2 single-language legacy URLs (`car-quote` FR, `health-quote` DE). No URL was created, renamed, redirected or removed. `published-paths.json` is unchanged.
- Every URL has one architecture type, derived from catalogue membership and the registry page type (never from the URL prefix). Source: `content/registry/catalogue.ts`.

| Type | URLs | Type | URLs |
|---|---|---|---|
| HOMEPAGE | 4 | QUOTE_REQUEST | 6 |
| INSURANCE_CATALOGUE | 4 | LOCAL_LANDING_PAGE | 4 |
| INSURANCE_PRODUCT | 124 (31 families) | COMPANY_PAGE | 4 |
| BROKERAGE_SERVICE | 16 (4 families) | CONTACT_PAGE | 4 |
| CALCULATOR | 4 | LEGAL_PAGE | 8 |
| INFORMATIONAL_GUIDE | 24 (6 guides) | BLOG_INDEX | 4 |

- Reclassified in the registry: `health-newborn` (P08 COLOS Baby), `welcome-switzerland` (S04) and `pension-assets-finder` (S05) changed from `guide` to `service`. Page IDs and URLs are unchanged.
- Canonical, hreflang (fr-CH/de-CH/en-CH/it-CH, x-default = FR), robots, html lang, unique titles and sitemap were all verified on the build and on current production. Both legacy single-language URLs correctly have no invented equivalents.
- Trailing slashes: `/assurances/` → 308 → `/assurances`. Locale roots keep their slash (`/en` → `/en/`). `/fr/…` → unprefixed.
- `/services` → 308 → `/assurances` is verified locally and in production. There is no competing `/services` landing page.

## Catalogue (ARCH-002)

- One shared definition holds **35 families in 6 categories** covering **37 approved concepts**. P05 is shown on the P02 card ("Inclut les médecines complémentaires") and P24 on the P23 card ("Inclut l'assistance à l'étranger"). Neither has its own page.
- Coverage on the crawled build: FR **35/35**, DE **35/35**, IT **35/35**, EN **35/35**, giving **140 localized destinations**.
- Before this change, P02–P09 were only small sub-links inside the "Assurance maladie" card. They now have their own cards.
- Each card shows:
  - the localized name (P08 as "COLOS Baby", with the page label underneath)
  - the registry description
  - a CTA ("Voir l'assurance" / "Voir le service")
  - its supporting pages (calculator, guides, quote pages)
- Cards are crawlable `<a href>` links. The whole card is clickable and has a visible keyboard focus.
- Category descriptions were corrected:
  - Pension previously described death cover only.
  - Business previously named only accident, pension and fleet.
  - The Italian advice section previously described the Renens office.
- The Lausanne local page stays under Brokerage services as a supporting card. It is not counted in the 35.
- Held items (P34, P35, S02, F01) are not in the catalogue.

## Blog separation (ARCH-003)

- Previously, all four blog pages listed the **health product page**, the **calculator** and, in EN, **/contact** as "posts". The production baseline crawl confirms this.
- Now the blog lists only the 6 published informational guides, taken from the registry classification:
  - family, deductible, care models, newcomers, switching health insurer, switching car insurer
- It then shows an honest localized empty state ("Aucun article n'est publié pour le moment…") with a link to the catalogue.
- No dates, article labels, authors, images or placeholder articles appear. No Article or BlogPosting schema exists anywhere (checked; none needed removal).
- The About page reuses the guides list without the empty state.
- No guide was moved, deleted or migrated. No robots, sitemap or redirect change was made.
- **Recommendation for the 4 blog index pages (owner decision):** keep them `index,follow` as the guides index; they are the crawl hub for the 6 guides, and their registry title already reads "Guides…". Exclude them from manual indexing requests (HOLD) until the blog strategy starts. Separately, the meta description mentions household and pension guides that do not exist yet; adjust it, or publish those guides, before requesting indexing.

## Navigation (ARCH-004)

- The header keeps the six entries: Accueil, Calculateur, Nos assurances (→ `/assurances` and localized equivalents), À propos, Blog, Contact. There is no oversized product menu.
- Added:
  - active section state (`aria-current` plus the underline), derived from the classification. Products and services highlight "Nos assurances"; guides highlight "Blog".
  - visible `focus-visible` outlines
  - Escape closes the mobile menu, and the menu button has `aria-controls`
- Fixed: the mobile drawer CTA was a white button on a white drawer (nearly invisible). It is now the brand colour.
- The language selector still offers only languages where the exact equivalent page exists.

## Breadcrumbs (ARCH-005)

- Products and brokerage services: **Accueil → Assurances → Produit**, visible and as BreadcrumbList. All 140 family URLs were verified. Before: health products went through "Assurance maladie", e.g. Accueil → Assurances → Assurance maladie → Dentaire.
- Guides, quote pages and the calculator: Accueil → Assurances → insurance line → page (topical; no intermediate URL that doesn't exist).
- About, contact, legal and blog: Accueil → page. Previously they were wrongly placed under "Assurances" (not rendered visibly, but returned by the shared helper).
- `parentId` values are unchanged, so the cannibalization analysis (`lineOf`) is unaffected.

## Internal links (ARCH-006)

- Crawl of all 206 URLs: **0 orphans** and **0 broken or redirecting internal links**. Every URL has at least 2 incoming internal links from other published pages.
- Homepage corrections:
  - The "Supplementary insurance" card now links to P02 instead of the health page.
  - Brokerage lines now link to S01, S03, S04 and S05. Before, they were only form preselections, and "Bienvenue en Suisse" linked to the newcomers guide.
  - The six business items are now links to P26–P30 and P32.
- Added `retirement-planning` to the related pages of pillar 3a and vested benefits.
- The footer is unchanged in size. Its category links now target the new catalogue anchors (`#mobility`, `#pension`, `#business`).
- Lowest link counts (2 incoming: catalogue plus one related product): moto, fleet, accident, hospital cash, rental guarantee, retirement planning, Lausanne, travel quote, DE health quote.

## Homepage (ARCH-008) and conversions (ARCH-009)

- The homepage already presents all lines. The hero now leads to the localized calculator and to the enquiry form; the design is unchanged.
- No change to forms, validation, lead attribution, CRM, BQore, database, email, calculator logic or quote payloads.
- The crawl verified on every service, guide, quote and local page that the header CTA reaches an on-page form with the correct enquiry category.
- **Not run:** the lead check (`scripts/check-leads.mjs`). It needs a disposable local PostgreSQL (`SEO_TEST_DATABASE_URL`), which is not available on this machine. No lead code changed. Run it before release if required.

## Indexing register (ARCH-010)

Files are in `docs/seo/reports/architecture/` and can be regenerated with `npm run seo:architecture`:

- `COLOS_ARCHITECTURE_REGISTER.csv`
- `COLOS_ALL_206_CANONICAL_URLS.txt`
- `COLOS_GSC_PRIORITY_READY_URLS.txt`
- `COLOS_GSC_HOLD_URLS.txt`
- `COLOS_URLS_FR/DE/IT/EN.txt`
- the crawl evidence: `live-check-local-build.json`, `live-check-production-baseline.json`

| Priority | URLs | Content |
|---|---|---|
| P0 | 12 | homepages, catalogues, calculators |
| P1 | 100 | ready products, services, travel quote, Lausanne |
| P2 | 24 | guides |
| P3 | 16 | about, contact, legal |
| **Ready total** | **152** | |
| HOLD | 54 | 4 blog indexes, 48 thin family URLs, 2 thin legacy quote URLs |

- The priorities are for manual inspection only. Robots and sitemap are unchanged. Sitemap presence is not evidence of indexing.
- 77 ready URLs are AI-reviewed translations. They meet the publication gate, and owner sign-off is noted per row.

## Remaining blockers and held items

1. **Not deployed or committed** (owner action). Post-deployment checks 1–10 of ARCH-011 are still outstanding.
2. **`www.colos.ch` has no DNS record** (production crawl: ENOTFOUND). Not changed; needs authorization.
3. **Held requirements already visible on the live homepage** (pre-existing, left unchanged, needs a business decision):
   - S02 "Gestion et mandat" section and CTA
   - F01 COLOS Friends with the CHF 100 reward
   - COLOS Baby CHF 200 reward text
   - P34/P35 (mortgage, private credit) in the homepage form's product list
4. The lead check was not run (no disposable database).
5. The validator now reports 0 errors (HEAD had 1: `INDEX_OUT_OF_DATE`, a CRLF line-ending artifact of the Windows checkout, cleared by `npm run registry:index`; no content change). There are 247 warnings, the same as at HEAD: 115 owner sign-off, 78 keyword-mismatch, 50 thin-content, 2 links to unpublished pages, 1 description length, 1 possible cannibalization (health ~ health-franchise, EN).
6. Lint: 1 pre-existing warning in `hooks/use-toast.ts`.

## Editorial Phase 02: resume point for Codex

- No "Phase 02 progress register" file exists in the repository. The state below is reconstructed from git history and the validator.
- The latest editorial commit is `12f9316` (P06, P07 and family guidance). The "16 Batch C pages awaiting final verification" are **not present** in this repository or working tree; recover them from the Codex workspace if they exist.
- Thin families still below 600 words (all four languages each):
  - P11 motorcycle, P14 building, P15 rental guarantee
  - P17 pillar 3a, P18 pillar 3b, P20 income protection, P21 vested benefits, P22 retirement planning
  - S01 insurance review, S03 cancellation and claims, S04 welcome to Switzerland, S05 LPP Finder
- Plus the legacy `car-quote` (FR) and `health-quote` (DE), which are merge candidates.
- **Exact next Phase 02 task:** expand P17 *Troisième pilier 3a* (`pillar-3a`, body `content/landing/pillar-3a/{fr,de,en,it}.ts`) to at least 600 verified words per language. Follow `docs/seo/content-workflow.md` (`npm run content:plan` → UPDATE_EXISTING_PAGE). Then continue with P18, P21, P22, P20, then P11, P14, P15, S01, S03, S04, S05. When a family passes, rerun `npm run seo:architecture` to move it from HOLD to P1.
- Architecture rule for new work: a new commercial family is added to `content/registry/catalogue.ts` in the same change that publishes it. The validator and `seo:check` enforce coverage.
