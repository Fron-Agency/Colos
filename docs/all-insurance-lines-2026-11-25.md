# Reinstating all insurance lines (25 Nov 2026)

Branch: `feature/all-insurance-lines` (not committed, not deployed).

The owner reversed the health-only decision. COLOS now offers every insurance line again:

- **Health insurance:** basic (LAMal/KVG) and supplementary (LCA/VVG). Health has the premium calculator.
- **Other lines:** car, household contents, private liability, life and pension (pillar 3a), legal protection, travel and pets. These lines have no calculator. Instead, the request form asks a few short questions for each line.

## URLs

The 22 URLs that returned 410 are back at their original addresses with HTTP 200. Each is self-canonical and indexable, and each is listed in the sitemap again.

- The retired list is empty (`lib/retired-routes.ts`). The previous list is in commit 12e6119.
- The sitemap now has 68 URLs:
  - 31 retained URLs
  - 22 reinstated URLs
  - 15 health landing pages

The content is restored from commit a897e7d, with its original publication status:

- German long-form pages: published.
- FR/EN service pages: use the coverage summaries.
- `car-quote` and `travel-quote`: FR only.
- `switch-car` and `liability`: DE only.

## Request form

The intent select has two groups:

- **Assurance maladie:** 7 intents, now including `supplementary_health`.
- **Autres assurances:** 7 intents.

There is also an "other request" option.

Each line can ask optional questions, for example vehicle type, year, cover or leasing for car. These questions ask for no health data. The answers are added to the message as French text.

`/api/contact` accepts every lead intent, plus `basic-health` from the calculator. Unknown categories get a 400.

## Site-wide copy (FR/DE/EN)

The site now presents COLOS as an insurance broker, with health insurance as the flagship. The following were updated:

- Hero
- How it works: four everyday situations
- Coverage cards: 9 cards
- Why COLOS: questions that apply to every line
- Homepage FAQ: 8 questions
- Footer (form copy and service links)
- Navigation
- Services hub
- About page
- Route titles and descriptions: home, hub, about, contact and blog
- Layout metadata, JSON-LD and the OG image

The homepage title no longer targets "assurance maladie". This leaves that query to `/services/assurance-sante`, so the two pages no longer compete for it.

The insurer logo strip shows all 21 insurers again. Its tagline says no partnership is implied.

## Company data (Zefix / commercial register of Valais)

The following details come from the commercial register. They now appear in privacy policy section 1 (FR/DE/EN/IT), the legal notice, the footer office line, the About page and the JSON-LD:

- **Name and form:** COLOS SA, société anonyme
- **Address:** Route du Simplon 51, 1902 Evionnaz
- **UID:** CHE-298.621.528
- **CH-ID:** CH-621-3010303-5
- **Official extract:** https://vb.chregister.ch/cr-portal/auszug/auszug.xhtml?uid=CHE-298.621.528

The board member's name is deliberately not shown on the website. The owner can decide whether to add it to the legal notice.

## Checks run locally

- `tsc` and `eslint`: clean.
- `next build`: OK.
- `node scripts/check-landing-seo.mjs 3124 published`: 173/173 checks pass. This covers:
  - the 68-URL sitemap
  - 200, self-canonical and indexable for each URL
  - reciprocal hreflang
  - unique titles and descriptions
  - every internal link returning 200
- `SEO_CHECK_LANDINGS=1 node scripts/check-leads.mjs`: passes. Each reinstated line's lead is accepted and its intent appears in the email. An unknown category is refused.
- Landing word counts: all pass.
