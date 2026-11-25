# COLOS.ch — health-only cleanup: 410 retirement, technical SEO and Phase 5 keyword map

Branch `health-only-correction` (uncommitted working tree on top of `524aaf4`, which is merged in `main` / PR #7).
Nothing is deployed. Tested on a local production build with production host headers (`Host: colos.ch`, `X-Forwarded-Proto: https`), 25 Nov 2026.

> Indexing is **not** claimed anywhere below. Sitemap inclusion and HTTP 200 are not evidence of Google indexing. No Search Console access was available in this session, so coverage, the Google-selected canonical and the last crawl date are unverified.

## 1. Final status of the 53 original sitemap URLs (local production build)

**31 retained**: `200`, `meta robots: index, follow`, no `X-Robots-Tag`, self canonical, exactly one H1, reciprocal hreflang, in sitemap.

| URL | hreflang cluster | Title (primary intent) |
|---|---|---|
| `/` · `/de/` · `/en/` | fr, de, en + x-default | Assurance maladie en Suisse – conseil personnalisé / Krankenversicherung Schweiz – persönliche Beratung / Swiss Health Insurance – Personal Advice |
| `/calculateur` · `/de/praemienrechner` · `/en/calculator` | fr, de, en | Calculateur de primes d’assurance maladie 2027 / Prämienrechner Krankenkasse 2027 / Swiss health insurance premium calculator 2027 |
| `/assurances` · `/de/versicherungen` · `/en/insurance` | fr, de, en | Nos services en assurance maladie / Unsere Dienstleistungen zur Krankenversicherung / Our health insurance services |
| `/services/assurance-sante` · `/de/krankenversicherung` · `/en/health-insurance` | fr, de, en | Assurance de base LAMal : prestations et modèles de soins / Krankenkassenberatung Schweiz: Grundversicherung & Modelle / Swiss basic health insurance (KVG): cover and care models |
| `/a-propos` · `/de/ueber-uns` · `/en/about` | fr, de, en | About COLOS SA |
| `/contact` · `/de/kontakt` · `/en/contact` | fr, de, en | Contact |
| `/blog` · `/de/blog` · `/en/blog` | fr, de, en | Health insurance guides |
| `/confidentialite` · `/de/datenschutz` · `/en/privacy` | fr, de, en | Privacy (legal review pending) |
| `/mentions-legales` · `/de/impressum` · `/en/legal-notice` | fr, de, en | Legal notice (legal review pending) |
| `/changer-caisse-maladie` · `/de/krankenkasse-wechseln` | fr, de (EN draft unpublished) | Changer de caisse maladie en 2027 / Krankenkasse wechseln 2027 |
| `/courtier-assurance-lausanne` | fr only | Conseil en assurance maladie près de Lausanne |
| `/de/krankenkassenofferte` | de only (FR/EN drafts unpublished) | Krankenkassenofferte anfragen in der Schweiz |

**22 retired**: `410 Gone`, no redirect, removed from sitemap, hreflang and canonical clusters, not blocked in robots.txt.

| Line | URLs (all 410) |
|---|---|
| Car | `/services/assurance-voiture`, `/de/autoversicherung`, `/en/car-insurance`, `/de/autoversicherung-wechseln`, `/devis-assurance-auto` |
| Travel | `/services/assurance-voyage`, `/de/reiseversicherung`, `/en/travel-insurance`, `/devis-assurance-voyage` |
| Life | `/services/assurance-vie`, `/de/lebensversicherung`, `/en/life-insurance` |
| Household | `/services/assurance-habitation`, `/de/hausratversicherung`, `/en/household-insurance` |
| Legal protection | `/services/assurance-protection-juridique`, `/de/rechtsschutzversicherung`, `/en/legal-protection-insurance` |
| Pets | `/services/assurance-animaux`, `/de/tierversicherung`, `/en/pet-insurance` |
| Liability | `/de/privathaftpflichtversicherung` |

No unexpected equivalent replacement was found for any of the 22. COLOS has no page about car, travel, life, household, legal or pet insurance, so no 301 is justified.

**External dependencies are unverified.** Search Console, backlinks, Ads final URLs and the Google Business Profile could not be checked. Semrush reports approximately zero organic traffic, which is not proof that a URL has no backlinks or index history. Before release, check Ads final URLs and the Google Business Profile for links to the 22 URLs.

## 2. URLs outside the sitemap (discovered from the route registry, aliases and legacy paths)

| Result | URLs |
|---|---|
| **410** (32 legacy aliases of the 22, answered directly with no 308 → 410 chain) | `/assurances/assurance-{vie,protection-juridique,habitation,voyage,animaux,voiture}`, `/de/versicherungen/{lebensversicherung,rechtsschutzversicherung,haushaltsversicherung,reiseversicherung,tierversicherung,autoversicherung}`, `/en/insurance/{life,legal-protection,home,travel,pet,car}-insurance`, `/fr/services/assurance-*` (6), `/fr/assurances/assurance-*` (6), `/fr/devis-assurance-auto`, `/fr/devis-assurance-voyage` |
| **308, one hop to a 200** | `/services` and `/services/` → `/assurances` (old internal path of the same hub, now health-only: a genuine equivalent), `/impressum` → `/mentions-legales` (same page, already consolidated), `/privacy` → `/confidentialite`, `/about` → `/a-propos`, `/calculator` → `/calculateur`, `/thank-you` → `/merci`, `/de` → `/de/`, `/en` → `/en/`, `/contact/` → `/contact`, `/fr` and 12 `/fr/<path>` forms → unprefixed path, `/assurances/assurance-sante` → `/services/assurance-sante`, `/de/versicherungen/krankenversicherung` → `/de/krankenversicherung`, `/en/insurance/health-insurance` → `/en/health-insurance` |
| **200 noindex** | `/merci`, `/de/danke`, `/en/thank-you` (form confirmation, `X-Robots-Tag: noindex, nofollow`) |
| **410** (pre-existing) | `/dp`, `/dp/*` |
| **404** | 9 unpublished health drafts (Italian variants, `/en/switch-health-insurance`, `/offre-assurance-maladie`, `/en/health-insurance-quote`); 14 never-published drafts of retired lines (`/it/assicurazione-*`, `/changer-assurance-voiture`, `/en/switch-car-insurance`, `/assurance-responsabilite-civile`, `/en/personal-liability-insurance`, `/de/autoversicherung-offerte`, `/en/car-insurance-quote`, `/de/reiseversicherung-offerte`, `/en/travel-insurance-quote`); internal `/advice/*`; the former dead blog target `/services/assurance-maladie` |

Redirects use **308** (Next.js permanent redirect). Google treats 308 like 301. Changing to 301 is a one-line change in `proxy.ts` if required. No catch-all redirect to the homepage exists.

## 3. Final sitemap (31 URLs)

`/`, `/de/`, `/en/`, `/calculateur`, `/de/praemienrechner`, `/en/calculator`, `/a-propos`, `/de/ueber-uns`, `/en/about`, `/assurances`, `/de/versicherungen`, `/en/insurance`, `/contact`, `/de/kontakt`, `/en/contact`, `/blog`, `/de/blog`, `/en/blog`, `/confidentialite`, `/de/datenschutz`, `/en/privacy`, `/mentions-legales`, `/de/impressum`, `/en/legal-notice`, `/services/assurance-sante`, `/de/krankenversicherung`, `/en/health-insurance`, `/changer-caisse-maladie`, `/de/krankenkasse-wechseln`, `/courtier-assurance-lausanne`, `/de/krankenkassenofferte`.

## 4. Test results

| Check | Result | Evidence |
|---|---|---|
| `next build` | PASS | Compiled, 16/16 static pages |
| `tsc --noEmit` | PASS | No errors (outside generated `.next` types) |
| `eslint .` | PASS | Exit 0. 2 warnings: `hooks/use-toast.ts`, anonymous default export in `lib/translations.ts` |
| 31 kept URLs | PASS | 31× 200, self canonical, one H1, `index, follow`, no X-Robots |
| 22 retired URLs | PASS | 22× 410, no `Location` header |
| 32 retired aliases | PASS | 32× 410 |
| Redirect chains | PASS | 0 chains. Every redirect is one 308 to a 200 |
| hreflang reciprocity | PASS | Every alternate is a kept page with an identical cluster. The language switcher uses the same registry (`available()`) |
| Internal links from kept pages | PASS | 0 non-200 targets, 0 links to retired URLs |
| Sitemap | PASS | 31 URLs = the kept set, 0 retired |
| robots.txt | PASS | 200, no `Disallow`, sitemap line present |
| Host canonicalisation (simulated) | PASS | `http://colos.ch`, `https://www.colos.ch`, `http://www.colos.ch` → 308 `https://colos.ch` (path and query kept) |
| Non-health lead categories | PASS | `/api/contact` with `car` / `travel-insurance` / `life` → 400. `/api/quote` with `car` → 400 |
| Lead E2E (`scripts/check-leads.mjs`) | PASS | Disposable local Postgres 18 + fixture mail server: validation 400, foreign origin 403, health contact (`switch_health`) and calculator (`basic-health`) delivered, `car` refused, mail failure → nothing stored, retry idempotent, attribution in email, no PII in `LeadConversion` |
| Off-topic wording on kept pages | PASS | Only two informational "Versicherungsbroker / insurance broker" sentences on the quote page (DE, EN draft) |
| Live `www.colos.ch` | **FAIL (DNS)** | `ENOTFOUND`: no DNS record, so no TLS or redirect. Add the record in Vercel/DNS |
| Live 410s | NOT YET | Requires deployment |
| Mobile/desktop browser test | NOT RUN | No browser driver here. `check-leads.mjs` runs a mobile browser pass when `SEO_BROWSER_DRIVER` (Playwright) is set |
| Search Console (coverage, Google canonical, last crawl) | BLOCKED | No access |

## 5. Changed files (uncommitted)

- **410 retirement**: `lib/retired-routes.ts` (new list), `proxy.ts` (410 before route matching), `lib/localized-routes.ts`, `content/landing/manifest.ts`, `content/landing/bodies.ts`, `lib/service-summaries.ts`, `lib/coverage-content.ts`, `components/insurance-article.tsx`.
- **Deleted** (all in Git history at `524aaf4`):
  - landing content: `content/landing/{car,life,household,legal-protection,liability,switch-car,car-quote,travel-quote}/*`
  - unused components with off-topic or fabricated content: `components/{ai-advisor,contact-section,premium-results,savings-calculator,testimonials}.tsx`
  - unused files: `lib/services-data.ts`, `hooks/use-mobile.ts`
- **Dictionaries**: `lib/translations.ts` (dropped unused sections `about`, `services`, `whyUs`, `footer`, `calculator`, `contact`, `testimonialsSection`, `savingsCalculator`; hub H1), `lib/italian.ts` (unpublished draft, health-only links).
- **Leads**: `lib/health-intents.ts` (`isHealthCategory`), `lib/lead-receipt.ts` (default category `general_health_question`), `app/api/contact/route.ts` and `app/api/quote/route.ts` (reject non-health categories; category shown in the contact email), `scripts/check-leads.mjs` (health fixture and refusal test).
- **Backup**: `docs/url-mapping-backup-2026-11-25.json` (full registry before retirement: 79 variants, 53 published).

Database: no schema change, no data touched. Historical leads keep their old categories.

## 6. Deployment checklist and rollback

1. Review the diff and this report. Commit and push the branch, then merge via PR.
2. Before merging: check Ads final URLs, the Google Business Profile and any campaigns for the 22 URLs.
3. After deploy, check each URL: `curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://colos.ch/de/autoversicherung` should give `410` for the 22 retired URLs and `200` for the 31 kept URLs. `https://colos.ch/sitemap.xml` should list 31 URLs.
4. In Search Console: submit the sitemap. Do **not** request indexing for retired URLs. Watch "Not found (404/410)" and coverage for 28 days.
5. Add the `www` DNS record. Vercel then serves www → apex with a 308.

**Rollback**: revert the merge commit. The route registry and content return unchanged, the 22 URLs serve 200 again, and the sitemap returns to 53 entries. No database changes are involved.

## 7. Phase 5 — keyword-to-URL map (approval needed before drafting)

None of the 9 proposed slugs exists in the registry, as a path, alias or draft. Keyword candidates are based on search intent. **Search volumes and difficulty must be validated in Semrush** (not available here).

| URL group | Primary intent | FR cluster | DE cluster | EN cluster | Conversion goal |
|---|---|---|---|---|---|
| `/` | Brand + head term, advice | assurance maladie suisse | Krankenversicherung Schweiz | swiss health insurance | Advice request |
| `/assurances` hub | Navigational: COLOS services | (brand) services assurance maladie | (brand) Dienstleistungen Krankenversicherung | (brand) health insurance services | Route to topic |
| `/services/assurance-sante` | Informational: basic insurance, cover, care models | assurance de base LAMal, modèles de soins | Krankenkassenberatung, Grundversicherung | basic health insurance Switzerland KVG | Advice request |
| `/calculateur` | Transactional: premium figures | calculateur prime assurance maladie 2027 | Prämienrechner Krankenkasse 2027 | health insurance premium calculator | Calculator lead |
| `/changer-caisse-maladie` | How-to: switching, deadlines | changer de caisse maladie, résiliation 30 novembre | Krankenkasse wechseln, Kündigung | switch health insurance (draft) | Switch help request |
| `/de/krankenkassenofferte` | Transactional: personal quote | (draft) offre assurance maladie | Krankenkassenofferte | (draft) health insurance quote | Quote request |
| `/courtier-assurance-lausanne` | Local | assurance maladie Lausanne | — | — | Local advice request |
| **NEW** `/assurance-maladie-nouveaux-arrivants` · `/de/krankenkasse-neuzuzueger` · `/en/health-insurance-newcomers-switzerland` | Obligation for newcomers: 3-month deadline, retroactive cover, exemptions, first insurer choice | assurance maladie nouvel arrivant Suisse, s’assurer en arrivant en Suisse, délai 3 mois LAMal | Krankenkasse Neuzuzüger, Krankenversicherung Zuzug Schweiz, Versicherungspflicht 3 Monate | health insurance new to Switzerland, expat health insurance Switzerland, 3 months to get health insurance | Newcomer advice request (intent `new_to_switzerland`) |
| **NEW** `/assurance-maladie-bebe` · `/de/krankenkasse-baby` · `/en/baby-health-insurance` | Insuring a newborn: before/after birth, deadlines, child deductible, supplementary before birth | assurance maladie bébé, assurer bébé avant la naissance, nouveau-né | Krankenkasse Baby, Baby vor Geburt versichern, Neugeborenes | baby health insurance Switzerland, insure baby before birth | Family advice request (intent `family_children`) + calculator with child |
| **NEW** `/franchise-assurance-maladie` · `/de/krankenkasse-franchise-vergleichen` · `/en/swiss-health-insurance-deductible` | Choosing a deductible: 300–2,500 vs costs, break-even, change deadlines | franchise assurance maladie, quelle franchise choisir, franchise 300 ou 2500 | Franchise Krankenkasse, welche Franchise, Franchise wechseln | Swiss health insurance deductible, which deductible to choose | Calculator use + advice (intent `franchise_model`) |

### Cannibalization controls

- **Deductible:** "franchise / Franchise / deductible" was removed from the homepage and service page titles. The calculator targets premium figures; the new page owns the decision of which deductible to choose. The service page links to the new page.
- **Babies vs. newcomers vs. calculator:**
  - The baby page owns the newborn timeline.
  - The newcomer page owns the 3-month arrival obligation.
  - The calculator keeps "premium calculation" and links to both pages.
  - The homepage "Familles et enfants" card should point to the baby page once it is published.
- **Language versions:** FR/DE/EN pages are equivalent versions of one logical page with one hreflang cluster, and each targets its local-language terms. No cross-topic translation reuse.

### Facts to source during drafting (BAG/Priminfo/KVG)

- **Newcomers:** 3-month enrolment deadline and retroactive cover; late-enrolment surcharge; exemption and right-of-option cases (EU/EFTA, cross-border workers, posted workers).
- **Babies:** registration within 3 months of birth for retroactive cover; applying for supplementary cover before birth; child deductible CHF 0–600; cantonal premium reductions.
- **Deductible:**
  - adult levels CHF 300/500/1,000/1,500/2,000/2,500 and child levels CHF 0–600
  - 10 % cost-sharing up to CHF 700 (adults) / CHF 350 (children)
  - deadlines for raising vs. lowering the deductible
  - the July-switch restriction
