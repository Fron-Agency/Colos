# Brief for the SEO specialist: COLOS.ch (next phase)

You are reviewing the SEO of **https://colos.ch**. The site belongs to COLOS SA, a Swiss insurance broker covering health, car, household contents, private liability, life/pension (pillar 3), legal protection, travel and pet insurance. It has a sales office in Renens, near Lausanne, and its head office in Evionnaz (Valais). The goal is qualified leads (advice and quote requests) from organic search in Switzerland. The health premium calculator covers health insurance only.

## What is already in place (do not redo)

- **Languages:** French (default, `/`), German (`/de/`), English (`/en/`). Every page has a self-referencing canonical and reciprocal hreflang (fr-CH, de-CH, en-CH, plus x-default pointing to the French page). The sitemap is generated automatically and currently has 77 URLs (FR 26, DE 26, EN 25).
- **Single page registry:** each page concept has one ID, localized slugs, a search intent, an intent group, and a primary and secondary keywords per language.
  - An automated gate blocks duplicate URLs, duplicate keyword owners, incomplete language clusters, unreviewed translations and slug changes.
  - It also flags possible cannibalization from keyword and content similarity.
- **Keyword data:** all keywords are linguistic suggestions only (`preliminary`). No Search Console or keyword-volume data has been used yet.
- **Attached files:**
  - `url-registry.csv`: every URL with its status
  - `keyword-ownership.csv`: proposed primary and secondary keywords per page and language
  - `cannibalization.csv`: overlapping page pairs with evidence
  - `sitemap-summary.md`

## Acquisition update

The local implementation now makes enquiry forms accessible directly from commercial pages. The French car quote and German health quote pages focus on requesting or discussing an offer. Their four sister translations remain drafts. The switching guide and cancellation templates now cover the annual cycle in all three languages. Treat the original overlap scores and seasonal copy below as historical context. Use the regenerated reports for current evidence.

Rank proposed work by qualified organic enquiries, followed by delivered enquiries and organic session conversion. Prioritise transactional, comparison, local and specific problem-solving needs in that order. Recommend new routes only for an unmet need with a supported service, distinct keyword owner, credible sources and a specific enquiry journey.

## Decisions we need from you

For each question, answer with a clear recommendation, the evidence behind it (Search Console, a keyword tool, live SERPs), and how confident you are.

1. **Health insurance quote pages: keep or merge?**
   - `/de/krankenkassenofferte` (live) overlaps heavily with `/de/krankenversicherung`: content similarity 0.57–0.79 and repeated FAQs. The premium calculator `/de/praemienrechner` also invites an "Offerte".
   - The French and English versions (`/offre-assurance-maladie`, `/en/health-insurance-quote`) are on hold.
   - Option A: keep the page, rewrite it as a short form-first page ("request or check an offer"), and publish FR/EN.
   - Option B: merge it into `/de/krankenversicherung` and 301 the old URL.
   - Which does the search data support?
2. **Car insurance quote page: keep or merge?**
   - `/devis-assurance-auto` (FR, live) repeats most of the car service content: liability vs casco, price factors, what to compare.
   - The DE and EN versions are on hold.
   - Should the quote content become the long-form French car service page `/services/assurance-voiture`, with `/devis-assurance-auto` 301-redirected there? Or is "devis assurance auto" a distinct transactional query that deserves its own page in all three languages?
3. **Keyword validation.** Please confirm or replace each primary keyword in `keyword-ownership.csv`, especially:
   - FR: "assurance voiture" vs "assurance auto"; "assurance ménage" vs "assurance habitation"; "offre" vs "devis" for health insurance
   - DE: "Krankenkassenberatung" vs "Krankenkasse"; "Autoversicherung vergleichen"; "Versicherungsmakler" vs "Versicherungsbroker"
   - EN: whether "… switzerland" suffixes reflect real queries
4. **Yearly switching deadline content.** The switching guide (`/changer-caisse-maladie`, `/de/krankenkasse-wechseln`, `/en/switch-health-insurance`) is built around "30 November 2026 for 2027".
   - Which evergreen structure do you recommend for December–October, when that deadline has passed?
   - Which seasonal elements should be updated each year, and when?
5. **Lausanne local page.**
   - `/courtier-assurance-lausanne` is now a general broker page using only verified facts: the Renens office at Rue de Lausanne 75, 1020 Renens, and no office in Lausanne itself. It also has DE and EN versions.
   - Is there real demand for "insurance broker Lausanne" in German and English, or should those versions be noindexed or merged?
   - Should a Google Business Profile for the Renens office be the primary local signal?
6. **Thin service pages.** The FR and EN service pages for health, car, household, life and legal protection use short summaries, while the German versions are long-form. Long-form FR/EN drafts exist. Which pages should get long-form content first, based on demand?
7. **Content gaps.** Which new topics would bring qualified leads without competing with existing pages? List up to 10 candidates per language, each with its intent, the page that would own it, and the data source.
8. **Titles and meta descriptions.** Review the titles in `url-registry.csv` for CTR. Flag any that are too similar within one language.

## Data we can provide (and what we ask of you)

- **Search Console:** an export of query × page data for the last 3 months, filtered to Switzerland, with clicks, impressions, CTR and position (API, Looker Studio, or "Search Analytics for Sheets"). Tell us if you need other dimensions. We will run it through our overlap report, `npm run seo:gsc`.
- **No invented numbers.** Do not invent search volumes, rankings or competitor data. Mark estimates as estimates.

## Constraints

- No city or canton page farms, no keyword-permutation pages, and no yearly duplicate pages.
- No made-up premiums, savings, reviews, guarantees, partnerships or offices.
- Published URLs keep their slugs. A change requires a 301 and a documented reason.
- Every new page must be published in FR, DE and EN together, and must have a distinct intent with a single keyword owner.

## Please return

1. A decision table for questions 1–6: page, recommendation, evidence and priority.
2. A corrected `keyword-ownership.csv`, marked "verified" where the data supports it.
3. A prioritised content plan for question 7.
4. Any technical issues you find on the live site, with the URL and evidence.
