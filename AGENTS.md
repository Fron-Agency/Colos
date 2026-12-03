<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# COLOS SEO rules (permanent)

COLOS SA is a Swiss insurance broker for all lines: health, car, household, private liability, life/pension, legal protection, travel, pets. The premium calculator is for health insurance only.

- Rank topics by qualified lead potential: quote requests, comparisons, local broker searches, specific customer problems, then informational journeys. Each commercial page needs a supported insurance line, customer problem, distinct value, primary CTA and direct mobile enquiry. The registry and content planner own these decisions.
- Measure organic enquiries by entrance, language and insurance line. Count delivered enquiries once and record qualification only on confirmed broker feedback. Use the health calculator only for health insurance.
- Languages: exactly French (default, no prefix), German `/de/`, English `/en/` and Italian `/it/` (re-added 2026-12-03). No `/fr/` edition. Canonical origin `https://colos.ch` (HTTPS, non-www). The URL decides the language.
- Single source of truth: `content/registry/pages/<id>.ts` (routing, metadata, status, parent/related, keyword ownership). Never hardcode public paths elsewhere; link with internal routes (`localizedHref`/`LocalizedLink`) or `page:<id>` in bodies. Never rename a page ID.
- After adding or removing a registry page or body file, run `npm run registry:index`.
- New pages: always start with `npm run content:plan` and follow `docs/seo/content-workflow.md`. Only CREATE_NEW_PAGE may get a new route; otherwise update the owning page.
- Publish all four languages together (or document `partialCluster`). Published translations need `translationReview` `ai` or `owner`. Never change a published slug (lock: `content/registry/published-paths.json`; migrations keep the old path in `aliases`).
- Content: verified Swiss facts only (BAG/OFSP, FINMA, Fedlex, Priminfo). No invented premiums, savings, reviews, guarantees, offices or partnerships. Date time-sensitive facts and set `reviewBy`. Swiss German uses "ss" (no ß).
- Before finishing SEO work: `npm run typecheck`, `npm run lint`, `npm run seo:validate` (0 errors), `npm run seo:test`; for releases also `npm run build` + `npm run seo:check -- --base=http://localhost:<port>` and the lead check on a disposable DB (never real leads).
- Never silence validator warnings by changing thresholds; record reviewed decisions in `seo.overlaps`.
- Do not deploy, push or submit sitemaps without explicit approval.
- Docs: `docs/seo/architecture.md`, `content-workflow.md`, `keyword-ownership.md`, `validation.md`, `gsc-monitoring.md`.
