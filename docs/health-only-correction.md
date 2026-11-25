# COLOS.ch — health-insurance-only correction (branch `health-only-correction`)

Implements the safe, non-destructive part of *COLOS_CH_FINAL_HEALTH_ONLY_DEEP_AUDIT_AND_CLAUDE_CODE* (24 Nov 2026).
Nothing is deployed, no route is deleted or redirected, and no draft translation is published.

## Route manifest vs. the 53-URL baseline

The sitemap is generated from `lib/localized-routes.ts` (pages + `content/landing/manifest.ts`) by `app/sitemap.ts`.
The local production build emits exactly **53 URLs**, identical to the supplied baseline: 31 retained, 22 retirement candidates.

Not in the sitemap (by design):
- `/merci`, `/de/danke`, `/en/thank-you`: confirmation page, `noindex`.
- 23 unpublished drafts: 12 Italian route variants, plus 11 landing drafts (`/en/switch-health-insurance`, `/offre-assurance-maladie`, `/en/health-insurance-quote`, and FR/DE/EN drafts of out-of-scope landings). They return 404 in production (checked) and render only with `NEXT_PUBLIC_SEO_REVIEW=1`.
- Aliases that 308-redirect to the canonical path (`/calculator`, `/about`, `/services`, `/assurances/<slug>`, `/de/versicherungen/<slug>`, `/en/insurance/<slug>`, `/fr/...`), plus `/dp/*`, which returns 410.
- The blog has **no individual article routes**. The former cards linked nowhere and had invented 2025 dates. They now link to the existing guides.

## What changed

| Area | Change |
|---|---|
| Homepage FR/DE/EN (`lib/translations.ts`) | Hero, "Notre approche", topic cards, "Pourquoi COLOS", FAQ (8 health questions + JSON-LD) and transparency text replaced with the spec §9/§10 health copy. "7 catégories de services" metric removed. |
| Logo strip (`components/insurer-logos.tsx`) | Only the 9 basic health insurers already shown (CSS, Helsana, SWICA, Assura, Sanitas, Visana, Concordia, KPT, Sympany). Tagline states no partnership is implied. |
| Navigation | Hub label "Nos assurances / Dienstleistungen / Services" → "Assurance maladie / Krankenversicherung / Health insurance" (URL unchanged). |
| Footer + all lead forms (`components/footer.tsx`, `lib/health-intents.ts`) | "Type d'assurance" replaced by health-only intents: `basic_health`, `premium_review`, `franchise_model`, `switch_health`, `family_children`, `new_to_switzerland`, `general_health_question`. Service links: published health pages only. "No diagnosis" notice added. Historical categories in stored leads are untouched. |
| Hub `/assurances` `/de/versicherungen` `/en/insurance` | Lists only health topics + calculator. Removed the 2025 savings widget (CHF 298/387/478, CHF 1,068) and the "devis gratuit / réponse en 24h" claims. Added a Priminfo (FOPH) source block. |
| Calculator | Source note under the results: premiums published on Priminfo (FOPH), indicative only. |
| Health service pages | "Related topics" no longer link to travel insurance. |
| Lausanne `/courtier-assurance-lausanne` | Rewritten health-only (URL kept). States that the office is in Renens, not in Lausanne. |
| About FR/DE/EN | DE "Versicherungsunternehmen" removed. Health-focused intro using only published facts (Evionnaz, Renens, FINMA number + register link). |
| Blog FR/DE/EN | Health-only intro. Cards link to real guides; no invented dates or "save hundreds" claims. |
| Metadata / JSON-LD / OG image | Home/hub/contact/blog/about titles & descriptions health-only. Organization JSON-LD no longer claims "indépendant" or health/life/car/home/travel/legal. OG image text updated. Copyright 2025 → 2026. |

## Per-URL disposition (all 53)

Status = local production build (`next start`), 24 Nov 2026. Every URL returned 200, one H1 and a self canonical. No retained page links to a retirement candidate (crawl of all internal links).

| # | URL | Lang | Decision | Done in branch | Open |
|---|---|---|---|---|---|
| 01 | `/` | FR | KEEP + REWRITE | Hero, sections, FAQ, meta, logos | Legal/business sign-off of copy |
| 02 | `/de/` | DE | KEEP + REWRITE | idem | idem |
| 03 | `/en/` | EN | KEEP + REWRITE | idem | idem |
| 04 | `/calculateur` | FR | KEEP + CALCULATOR AUDIT | Priminfo source note; per-person household totals | Priminfo reuse permission (see decisions) |
| 05 | `/de/praemienrechner` | DE | idem | idem | idem |
| 06 | `/en/calculator` | EN | idem | idem | idem |
| 07 | `/a-propos` | FR | KEEP + REWRITE | Health intro, FINMA register link | Verify legal entity / FINMA category |
| 08 | `/de/ueber-uns` | DE | KEEP + REWRITE | "Versicherungsunternehmen" removed | idem |
| 09 | `/en/about` | EN | KEEP + REWRITE | idem | idem |
| 10 | `/assurances` | FR | KEEP + REWRITE | Health-only hub, widget removed | — |
| 11 | `/de/versicherungen` | DE | KEEP + REWRITE | idem, "kostenlose Offerte / 24 Std" removed | — |
| 12 | `/en/insurance` | EN | KEEP + REWRITE | idem, "free quote / 24h" removed | — |
| 13 | `/contact` | FR | KEEP + REWRITE | Health intents, no-diagnosis note | Contact-OR-email rule, marketing opt-in (decisions) |
| 14 | `/de/kontakt` | DE | idem | idem | idem |
| 15 | `/en/contact` | EN | idem | idem | idem |
| 16 | `/blog` | FR | KEEP + REWRITE | Cards → real guides | Real articles to be written |
| 17 | `/de/blog` | DE | idem | idem | idem |
| 18 | `/en/blog` | EN | idem | idem | idem |
| 19 | `/confidentialite` | FR | LEGAL REVIEW | Not changed | Counsel review (art. 6 nLPD wording, newsletter, GTM) |
| 20 | `/de/datenschutz` | DE | LEGAL REVIEW | Not changed | idem |
| 21 | `/en/privacy` | EN | LEGAL REVIEW | Not changed | idem |
| 22 | `/mentions-legales` | FR | LEGAL REVIEW | Not changed | Verify UID, FINMA no., offices |
| 23 | `/de/impressum` | DE | LEGAL REVIEW | Not changed | idem |
| 24 | `/en/legal-notice` | EN | LEGAL REVIEW | Not changed | idem |
| 25 | `/services/assurance-sante` | FR | KEEP + CORRECT | Travel related link removed | FR long-form body is an unpublished draft translation (review) |
| 26 | `/de/krankenversicherung` | DE | KEEP + CORRECT | Related links health-only | — |
| 27 | `/en/health-insurance` | EN | KEEP + CORRECT | Travel related link removed | EN long-form body draft (review) |
| 28 | `/services/assurance-vie` | FR | RETIRE AFTER APPROVAL | Unlinked from all retained pages | GSC/backlinks/leads data → 410/404/301 decision |
| 29 | `/de/lebensversicherung` | DE | RETIRE AFTER APPROVAL | idem | idem |
| 30 | `/en/life-insurance` | EN | RETIRE AFTER APPROVAL | idem | idem |
| 31 | `/services/assurance-protection-juridique` | FR | RETIRE AFTER APPROVAL | idem | idem |
| 32 | `/de/rechtsschutzversicherung` | DE | RETIRE AFTER APPROVAL | idem | idem |
| 33 | `/en/legal-protection-insurance` | EN | RETIRE AFTER APPROVAL | idem | idem |
| 34 | `/services/assurance-habitation` | FR | RETIRE AFTER APPROVAL | idem | idem |
| 35 | `/de/hausratversicherung` | DE | RETIRE AFTER APPROVAL | idem | idem |
| 36 | `/en/household-insurance` | EN | RETIRE AFTER APPROVAL | idem | idem |
| 37 | `/services/assurance-voyage` | FR | RETIRE AFTER APPROVAL | idem | idem |
| 38 | `/de/reiseversicherung` | DE | RETIRE AFTER APPROVAL | idem | idem |
| 39 | `/en/travel-insurance` | EN | RETIRE AFTER APPROVAL | idem | idem |
| 40 | `/services/assurance-animaux` | FR | RETIRE AFTER APPROVAL | idem | idem |
| 41 | `/de/tierversicherung` | DE | RETIRE AFTER APPROVAL | idem | idem |
| 42 | `/en/pet-insurance` | EN | RETIRE AFTER APPROVAL | idem | idem |
| 43 | `/services/assurance-voiture` | FR | RETIRE AFTER APPROVAL | idem | idem |
| 44 | `/de/autoversicherung` | DE | RETIRE AFTER APPROVAL | idem | idem |
| 45 | `/en/car-insurance` | EN | RETIRE AFTER APPROVAL | idem | idem |
| 46 | `/changer-caisse-maladie` | FR | KEEP + CORRECT | Unchanged (2027 dates already correct) | Year-rollover review by 1 Dec 2026 (`reviewBy`) |
| 47 | `/de/krankenkasse-wechseln` | DE | KEEP + CORRECT | Unchanged | idem |
| 48 | `/courtier-assurance-lausanne` | FR | KEEP URL + HEALTH | Rewritten health-only | Slug rename only after GSC/backlink review |
| 49 | `/de/autoversicherung-wechseln` | DE | RETIRE AFTER APPROVAL | Unlinked | GSC/backlinks/leads data |
| 50 | `/de/privathaftpflichtversicherung` | DE | RETIRE AFTER APPROVAL | Unlinked | idem |
| 51 | `/de/krankenkassenofferte` | DE | KEEP + CORRECT | Linked from DE homepage/footer | — |
| 52 | `/devis-assurance-auto` | FR | RETIRE AFTER APPROVAL | Unlinked | idem |
| 53 | `/devis-assurance-voyage` | FR | RETIRE AFTER APPROVAL | Unlinked | idem |

The 22 retirement candidates still return 200 and remain in the sitemap/hreflang. Per spec §12 Phase 4, retirement (410/404 or a justified 301, then sitemap removal) happens only after per-URL Search Console, backlink, paid-campaign and lead data is reviewed and approved. Their own pages still contain their original product content and quote forms.

## Tests

| Test | Result | Evidence |
|---|---|---|
| `next build` | PASS | Build completed, all routes compiled |
| `tsc --noEmit` | PASS | No errors outside generated `.next` types |
| `eslint app lib components content` | PASS (no new issues) | 8 problems, identical on `main`, all in unrendered `contact-section.tsx` / `premium-results.tsx` |
| 53 sitemap URLs: status / H1 / canonical | PASS | All 200, one H1, self canonical |
| Out-of-scope wording on 31 retained URLs | PASS | Only incidental "Versicherungsbroker" sentence on `/de/krankenkassenofferte` (informational) |
| Internal links from retained pages | PASS | 0 broken, 0 links to retirement candidates |
| Form intents FR/DE/EN | PASS | Rendered `<select>` contains only the 7 health intents |
| External links (Priminfo, FINMA registers) | PASS | HTTP 200 |
| Form E2E delivery (lead email + DB) | BLOCKED | `/api/contact` sends real email via Resend; needs a test-mode key/recipient |
| GSC / backlinks / GA4 per retired URL | BLOCKED | Needs Search Console / analytics access |
| www → apex, http → https | BLOCKED | Needs the live domain (www DNS still unresolved) |
| Responsive / keyboard screenshots | NOT RUN | No browser automation in this session |

## Decisions needed from the owner

1. **Supplementary health insurance**: offered or not? If yes, add `supplementary_health` to `lib/health-intents.ts` and a homepage card.
2. **Calculator data source**: the calculator fetches premiums from priminfo.admin.ch at request time. Confirm reuse/redistribution is acceptable, or switch the flow to an enquiry with a Priminfo hand-off.
3. **22 retirements**: provide GSC/backlink/lead data per URL, then approve 410/404 or a specific relevant 301 for each.
4. **Legal/privacy**: confirm UID, FINMA number and category, offices, fee model, and the privacy-notice lawful bases before any further claims are added.
5. **Lead form**: the spec asks for "phone OR e-mail" and a separate marketing opt-in. Today both phone and e-mail are required and there is no marketing checkbox. Change only on your instruction.
6. **Draft translations**: FR/EN long-form health service bodies and EN switch guide remain unpublished until reviewed.
7. **Italian**: `lib/italian.ts` and `it` drafts still contain general-insurance copy. They are unpublished; rewrite before any Italian launch.

## Update 25 Nov 2026

The 22 out-of-scope URLs were approved for retirement with HTTP 410. See `docs/health-only-release-2026-11-25.md` for the implementation, tests and the Phase 5 keyword map.

## Deployment / rollback

Merge this branch as one deploy ("shared health-only messaging"). Retirements ship separately after approval.
Rollback = revert the merge commit. No database or route changes are involved.
