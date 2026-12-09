# SEO validation

| Command | Needs | Checks |
|---|---|---|
| `npm run registry:index` | nothing | Regenerates `content/registry/index.ts`, `seo-index.ts` and `content/landing/index.ts` |
| `npm run seo:validate` | nothing | Static publication gate. Exits 1 on errors. `--verbose` shows notes. `--update-lock` records the published paths. |
| `npm run seo:test` | nothing | Fixture tests A–H of the content workflow. All in memory. |
| `npm run seo:check -- --base=<url>` | `next start` or production | Checks every registry-derived URL: HTTP status, canonical, hreflang, `lang`, title/description/H1, robots, sitemap, aliases, drafts, unknown URLs and internal links |
| `npm run seo:schema` | nothing (`--vocab=<file>` optional) | Structured data of every published page: entity graph, breadcrumbs, FAQ, review rules, new-page fixture; with `--vocab` also the schema.org vocabulary. See `structured-data.md`. |
| `npm run seo:report` | nothing (`live-check.json` optional) | Writes the CSV reports in `docs/seo/reports/` |
| `npm run seo:gsc -- --file=export.csv` | a Search Console export | Lists queries where several pages share impressions |
| `npm run content:plan -- ...` | nothing | Gives the new-page decision; `--write` scaffolds the files |
| `SEO_TEST_DATABASE_URL=... SEO_CHECK_LANDINGS=1 node scripts/check-leads.mjs` | a disposable local Postgres | Lead forms: contact, calculator and 30 landing pages. Mail is mocked; no real leads are sent. |

## Severity model

**Errors block publication.** `seo:validate` fails on any of these:
- duplicate page ID; duplicate path or alias (case-insensitive)
- invalid path, prefix or trailing slash; reserved route; collision with another page's internal route
- unknown parent or related ID; parent cycle
- incomplete cluster without `partialCluster`
- published translation with `translationReview: 'none'`
- missing body or metadata; `TODO` placeholder in a published body
- a published slug that differs from `published-paths.json`
- duplicate title in one locale
- hreflang without a self reference, x-default other than FR, or a target that is not a published variant
- sitemap duplicate, missing URL or invalid URL
- duplicate keyword or intent owner; missing primary keyword or `seo` record
- broken `page:` link
- stale generated index files

**Warnings need review.** Possible cannibalization, unresolved overlaps, keyword cluster mismatch, owner sign-off pending (AI-reviewed translation), passed review date, thin content (< 600 words), title or description length, orphan pages (no contextual incoming link), links to unpublished pages, and a live URL that was unpublished.

**Notes are informational.** Preliminary keyword data, no lastmod date, short service content, and overlaps reviewed as distinct.

Resolve warnings by fixing the content or architecture, or by recording a reviewed decision in `seo.overlaps`. Thresholds live in `scripts/seo/lib/validate.ts` (`THRESHOLDS`). They were calibrated on 2026-11-26: known duplicates scored 0.57–0.79 and distinct parent/child guides scored 0.35–0.55. Change them only with evidence, never to silence a warning.

## Release checklist

1. `npm run typecheck && npm run lint && npm run seo:validate && npm run seo:test`
2. `npm run build`, then `npx next start -p 3124` and `npm run seo:check -- --base=http://localhost:3124`
3. The lead check against a disposable database
4. `npm run seo:report`
5. After deployment: `npm run seo:check -- --base=https://colos.ch`
