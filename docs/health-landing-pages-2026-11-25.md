# COLOS.ch — 5 health landing groups × FR/DE/EN (15 pages): release report

Branch `seo/health-landing-pages`, created from `main` at `fa82aba` (PR #8, health-only cleanup + 410s). Changes are uncommitted.
**Status (25 Nov 2026, release): PUBLISHED** with owner authorization. `healthLandingStatus = 'published'`. See §8.

## 1. Page map (15 URLs)

| Group (pageId) | Lang | URL | Primary keyword | SEO title | H1 | Words | FAQs |
|---|---|---|---|---|---|---|---|
| health-newcomers | fr | `/assurance-maladie-nouveaux-arrivants` | assurance maladie nouveaux arrivants suisse | Assurance maladie nouveaux arrivants en Suisse \| COLOS | Assurance-maladie pour les nouveaux arrivants en Suisse : les étapes essentielles | 2135 | 10 |
| | de | `/de/krankenkasse-neuzuzueger` | krankenkasse neuzuzüger schweiz | Krankenkasse für Neuzuzüger in der Schweiz \| COLOS | Krankenkasse für Neuzuzüger in der Schweiz: Anmeldung und Vergleich | 1836 | 10 |
| | en | `/en/health-insurance-newcomers-switzerland` | health insurance newcomers switzerland | Health Insurance for Newcomers to Switzerland \| COLOS | Health insurance for newcomers to Switzerland: a practical guide | 2018 | 10 |
| health-newborn | fr | `/assurance-maladie-bebe` | assurance maladie bébé suisse | Assurance maladie bébé en Suisse : démarches \| COLOS | Assurance-maladie pour bébé en Suisse : préparer l’inscription avant et après la naissance | 2122 | 10 |
| | de | `/de/krankenkasse-baby` | krankenkasse baby schweiz | Krankenkasse fürs Baby in der Schweiz \| COLOS | Krankenkasse fürs Baby: Anmeldung vor und nach der Geburt | 1867 | 10 |
| | en | `/en/baby-health-insurance-switzerland` | baby health insurance switzerland | Baby Health Insurance in Switzerland \| COLOS | Health insurance for babies in Switzerland: before and after birth | 1965 | 10 |
| health-franchise | fr | `/franchise-assurance-maladie` | franchise assurance maladie 300 ou 2500 | Franchise assurance maladie : CHF 300 ou 2’500 ? \| COLOS | Franchise assurance-maladie en Suisse : choisir entre CHF 300 et CHF 2’500 | 2178 | 10 |
| | de | `/de/krankenkasse-franchise-vergleichen` | krankenkasse franchise 300 oder 2500 | Krankenkasse Franchise 300 oder 2500? \| COLOS | Krankenkasse Franchise vergleichen: CHF 300 oder CHF 2’500? | 1859 | 10 |
| | en | `/en/swiss-health-insurance-deductible` | swiss health insurance deductible 300 vs 2500 | Swiss Health Insurance Deductible: 300 vs 2500 \| COLOS | Swiss health insurance deductible: CHF 300 versus CHF 2,500 | 2047 | 10 |
| health-family | fr | `/assurance-maladie-famille` | assurance maladie famille suisse | Assurance maladie famille en Suisse \| COLOS | Assurance-maladie pour la famille en Suisse : comparer les besoins de chacun | 2096 | 10 |
| | de | `/de/krankenkasse-familie` | krankenkasse familie schweiz | Krankenkasse für Familien in der Schweiz \| COLOS | Krankenkasse für Familien: mehrere Personen sinnvoll vergleichen | 1652 | 10 |
| | en | `/en/family-health-insurance-switzerland` | family health insurance switzerland | Family Health Insurance in Switzerland \| COLOS | Family health insurance in Switzerland: compare each person's needs | 1933 | 10 |
| health-models | fr | `/modeles-assurance-maladie` | modèles assurance maladie suisse | Modèles assurance maladie : HMO, Telmed, 2027 \| COLOS | Modèles d’assurance-maladie en Suisse : comprendre les différences avant de choisir | 2204 | 10 |
| | de | `/de/krankenkassenmodelle-vergleichen` | krankenkassenmodelle vergleichen schweiz | Krankenkassenmodelle vergleichen: HMO & Co. \| COLOS | Krankenkassenmodelle in der Schweiz: Unterschiede und Regeln | 1865 | 10 |
| | en | `/en/swiss-health-insurance-models` | swiss health insurance models comparison | Swiss Health Insurance Models Explained \| COLOS | Swiss health insurance models: how standard, HMO and Telmed differ | 2037 | 10 |

Slugs, titles, descriptions and H1s are exactly as in the package map. Word counts come from `scripts/landing-wordcount.ts`: H1, intro, sections, FAQ and closing are counted; the lead form, CTA buttons, notes and the "further reading" list are excluded.
Search volume and difficulty are **UNVERIFIED** (no Semrush/GSC access).

Full content: `content/landing/{newcomers,newborn,franchise,family,models}/{fr,de,en}.ts`.

## 2. Cannibalization review

None of the 15 paths existed before (no route, alias or draft). Each group has one owner intent; existing pages keep theirs:

| Existing / new URL group | Owns | Does not target |
|---|---|---|
| `/` home | brand + "assurance maladie Suisse" + advice | specialist topics below |
| `/assurances` hub | navigation: "nos services" | any informational keyword (lists the new pages once published) |
| `/services/assurance-sante` | LAMal/KVG basic cover and models overview | deductible choice, newborn, newcomer |
| `/calculateur` | 2027 premium figures | deductible decision, model explanation |
| `/changer-caisse-maladie` | switching insurer, 30 Nov deadline | first enrolment (newcomers, newborn) |
| `/de/krankenkassenofferte` | personal quote request | educational guides |
| newcomers | first enrolment after moving (3-month obligation, exemptions) | switching an existing policy |
| newborn | enrolling a baby around birth | household-wide comparison |
| franchise | choosing a deductible by total annual cost (worked example) | insurer prices (calculator) |
| family | comparing several individual policies in one household | birth paperwork |
| models | how care models affect access to care, 2027 categories | premium figures |

Overlap controls in the copy: each page links to its neighbour for the adjacent intent instead of covering it. Examples: the franchise page sends switching to the switch guide and prices to the calculator; newborn sends household questions to the family page.

## 3. Architecture and lead attribution

- **Routing:** one manifest entry per group (`content/landing/manifest.ts`) with explicit `fr/de/en` paths (no slug derivation), served by the existing `app/advice/[topic]` route and `LandingArticle` template. No design changes.
- **Publication switch:** `healthLandingStatus` in `manifest.ts` controls all 15 pages (metadata and bodies). With `'draft'` the pages return 404 and appear in no sitemap, hreflang or link. Setting it to `'published'` releases all three languages of every group together.
- **Drafts:** they render only in a review build (`NEXT_PUBLIC_SEO_REVIEW=1`, every page `noindex`). Drafts deliberately carry no canonical or hreflang.
- **Lead attribution** (existing contract unchanged):
  - The page category pre-selects the form intent: newcomers `new_to_switzerland`, newborn and family `family_children`, franchise and models `franchise_model`.
  - The page id (`health-newcomers`, …) is stored in `LeadConversion.pageId` and shown in the lead email.
  - So the package's `lead_source=health_*` corresponds to `pageId=health-*`.
  - If the CRM needs a literal `lead_source` field, that is a separate schema change.
- **Hub:** `/assurances` now lists every published health-category page, so the five groups appear there automatically on publication.

## 4. Test results

| Check | Command | Result |
|---|---|---|
| Build | `npx next build` | PASS |
| TypeScript | `npx tsc --noEmit` | PASS |
| Lint | `npx eslint .` | PASS (0 errors, 2 old warnings) |
| Word count ≥ 1,500 and 8–12 FAQs, 15 pages | `node_modules/.bin/jiti scripts/landing-wordcount.ts` | PASS 15/15 (1,652–2,204 words, 10 FAQs each) |
| Draft state (what ships now) | `node scripts/check-landing-seo.mjs 3124 draft` | PASS 76/76: 15 drafts 404, not in sitemap, no links to them; 31 retained 200/self-canonical/1 H1/indexable; 22 retired 410 |
| Review build | `NEXT_PUBLIC_SEO_REVIEW=1` build + `… review` | PASS 136/136: 15 pages 200, server-rendered, `<html lang>` fr/de/en-CH, 1 H1, noindex (header and meta), no canonical or hreflang on drafts, health-only form, unique titles/descriptions on 46 pages, all internal links 200 |
| Publication simulation (statuses flipped temporarily, then restored) | `… published` | PASS 151/151: 15 × 200, index/follow, self-canonical, reciprocal hreflang fr-CH/de-CH/en-CH incl. self for all 5 groups, 3-language switcher, sitemap 46 URLs each once, unique metadata, every internal link on 46 pages = 200, hub lists the 5 topics |
| Lead E2E, all 15 pages | `SEO_CHECK_LANDINGS=1 node scripts/check-leads.mjs` (disposable Postgres + fixture mail) | PASS: each lead accepted, `LeadConversion.pageId`/locale/landing page correct, intent and page id in the email; existing validation, refusal, retry and dedup tests still pass |
| Mobile 375 px / desktop screenshots, keyboard, hydration console | — | **BLOCKED**: no browser driver in this environment. `check-leads.mjs` runs a mobile pass when `SEO_BROWSER_DRIVER` (Playwright) is set |
| Live production checks, GSC | — | **BLOCKED**: not deployed; no Search Console access |
| www → apex | — | **BLOCKED**: `www.colos.ch` has no DNS record |

## 5. Fact check and editorial changes to the French source

Verified against official sources (all cited URLs return 200; the DE/EN pages cite the localized BAG or Priminfo pages):
- 3-month enrolment for new residents and newborns, retroactive cover, late surcharge (BAG, Versicherungspflicht).
- Deductibles: adults CHF 300 / 500 / 1,000 / 1,500 / 2,000 / 2,500; children CHF 0 and options up to 600 (BAG, Wahlfranchisen; also confirmed live on Priminfo).
- Co-payment 10 %, capped at CHF 700 (adults) and CHF 350 (children).
- 2027 Priminfo model categories BASE, FLEX, PRAXIS, TEL_DIG, PHARM (seen live on priminfo.admin.ch).
- Franchise example arithmetic: 300 + 370 = 670 → 6,670; 2,500 + 150 = 2,650 → 7,450. Premiums are labelled fictitious on the page.

Changes made to the French drafts:
- **Developer-voice sentences rewritten** into customer copy: "le formulaire devrait demander…", "COLOS doit expliquer…", "Si le parcours COLOS ne fournit pas de données…", "n’essayons pas de reproduire…", "COLOS ne doit pas afficher un compte à rebours…", "lorsque cette page sera publiée".
- **Calculator described accurately:** "uses the premiums published on Priminfo; indicative; the insurer’s offer is binding".
- **Editorial notes, source metadata and draft markers** are not rendered.

Needs owner, legal or editorial confirmation before publication:
1. One-line descriptions of PRAXIS / PHARM / TEL_DIG / FLEX, especially FLEX ("several first-contact options").
2. Deductible-change deadlines: intentionally not stated as dates. Confirm wording, or add the rule once verified.
3. Family page: "insurers may grant reductions for some children". Confirm the wording.
4. Newborn page: the supplementary-insurance-before-birth paragraph (neutral, no product offer). Also confirm whether COLOS advises on supplementary cover at all.
5. "Ask how COLOS is paid" appears on several pages. Confirm the fee and remuneration statement you want shown.
6. Priminfo data reuse in the calculator (open since the earlier audit).
7. **Translation review:** the 10 DE/EN versions are new localizations (origin `translation`) and need a native de-CH and en-CH editorial pass.

## 6. Publication steps (after approval)

1. Apply editorial fixes from §5, then run `landing-wordcount.ts` and `check-landing-seo.mjs … review` again on a preview deployment (`NEXT_PUBLIC_SEO_REVIEW=1`).
2. Set `healthLandingStatus = 'published'` in `content/landing/manifest.ts` (one line, all 15 pages).
3. Build and run `node scripts/check-landing-seo.mjs <port> published` (expect 151/151) and `SEO_CHECK_LANDINGS=1 node scripts/check-leads.mjs`.
4. Optional, after publication only: point the homepage "Familles et enfants / Familien und Kinder / Families" card to the family page and add contextual links from `/services/assurance-sante`.
5. Deploy, verify live with the same script against production, submit the sitemap in Search Console. Do not request indexing for retired URLs.

**Rollback:** set `healthLandingStatus` back to `'draft'` and redeploy (the pages return 404 and leave the sitemap), or revert the commit. No database, route-retirement or design changes are involved.

## 7. Changed files

- New:
  - `content/landing/{newcomers,newborn,franchise,family,models}/{fr,de,en}.ts` (15 bodies)
  - `scripts/check-landing-seo.mjs`
  - `scripts/landing-wordcount.ts`
  - this report
- Modified:
  - `content/landing/manifest.ts` (5 groups, publication switch)
  - `content/landing/bodies.ts` (15 entries)
  - `app/services/page.tsx` (hub lists all health categories)
  - `scripts/check-leads.mjs` (15-page lead E2E)

## 8. Release 25 Nov 2026: resolved items and changes

Resolved before publication (FR/DE/EN):
- **2027 model categories:** verified on Priminfo ("Assurance de base"). PRAXIS = doctor's practice first; TEL_DIG = telephone/app/online medical centre first; PHARM = pharmacy first; FLEX = choice between several contact points (e.g. family doctor or telemedicine centre). The existing descriptions match; no change.
- **Deductible-change deadlines:** verified in the Priminfo FAQ and now stated on the three deductible pages (section and FAQ).
  - Lowering takes effect at year end, with written notice by the last working day of November.
  - Raising is possible only at the start of a calendar year; written notice is recommended by mid-December.
  - The rule is stated, not a calendar date, so the text does not expire.
- **Family discounts:** the text now says some insurers *may* grant reductions for children, that their existence, conditions and amount depend on the insurer and the rules, and that no family discount is guaranteed.
- **Supplementary insurance:** remains neutral and educational. No page states that COLOS sells it, and supplementary is not offered as a form intent.
- **COLOS compensation:** "ask how COLOS is paid" was removed from the newcomers and models pages (FR/DE/EN). No commission, payment-method or free-service claim appears on the 15 pages.
  - Out of scope, unchanged: the existing published pages (`/services/assurance-sante` FR/DE body, `/de/krankenkassenofferte` FR draft, Lausanne) keep their neutral "remuneration should be clarified before any commitment" sentence from the approved health-only spec.

Internal links added (same-language, only to published pages):
- **Homepage card** "Familles et enfants / Familien und Kinder / Families and children" now links to the family page (was the calculator).
- **Service pages:** `/services/assurance-sante` and `/en/health-insurance` related topics gain newcomers, deductible and models; `/de/krankenversicherung` "Weitere Informationen" gains the same three.
- **Hub:** `/assurances`, `/de/versicherungen` and `/en/insurance` list all five topics automatically.
- **Result:** every new page has 3–5 inbound same-language links, so none is an orphan.

Pre-deploy test results (local production build with production host headers):
- `next build`, `tsc --noEmit`, `eslint .`: PASS.
- `landing-wordcount.ts`: 15/15 PASS (1,664–2,236 words, 10 FAQs each).
- `check-landing-seo.mjs published`: 151/151 PASS.
- `SEO_CHECK_LANDINGS=1 check-leads.mjs`: PASS (15 pages + existing contact/calculator suite).
- Calculator: `/api/premiums` returned 26 live Priminfo rows; `/calculateur`, `/de/praemienrechner` and `/en/calculator` return 200.
- Mixed-language scan of the 15 files: no foreign-language text (only the German article "des" matched).
- **Not executed:** browser screenshots at 375 px or desktop, keyboard and hydration console checks (no browser driver available). The language review is my own (AI) review, not independent human proofreading.
