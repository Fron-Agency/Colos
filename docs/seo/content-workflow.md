# Creating a new SEO page

This workflow applies to "Create a new SEO page about [topic]". Claude or another agent can run it inside the repository. It needs no CMS and no translation API.

## 1. Discover

Prioritise quote requests, then comparison, local broker searches, specific customer problems and finally informational searches with a clear route to an enquiry. The primary KPI is qualified organic enquiries. Use search volume and rankings to diagnose reach.

Write down the following for the topic:
- insurance line (category)
- audience
- user problem
- search intent: informational, commercial, transactional, local or problem-solving
- conversion objective, primary CTA and the journey from search to an enquiry
- distinct value versus the existing parent and related pages
- evidence that COLOS offers the service and can substantiate the proposed content
- geographic scope (`CH`, or `CH-VD:<city>` for local pages)

## 2. Check for conflicts before creating anything

```bash
npm run content:plan -- --id=<page-id> --topic="<topic>" --category=<lead category> \
  --parent=<parent page id|services> --intent=<searchIntent> --group=<line.intent> \
  --audience="<customer>" --problem="<need>" --distinct="<reason for a dedicated page>" \
  --conversion="<desired enquiry>" --cta="<primary action>" --journey="<search to enquiry>" \
  --evidence="<service availability and factual sources>" \
  --kw-fr="<primary>; <secondary>; ..." --kw-de="..." --kw-en="..." --kw-it="..." [--slug-fr=...] [--scope=CH]
```

The command prints one of four decisions, with evidence:

| Decision | Meaning | What to do |
|---|---|---|
| `CREATE_NEW_PAGE` | Documented service and acquisition purpose with no ownership conflict | Continue |
| `UPDATE_EXISTING_PAGE` | Another page already owns this keyword or intent | Improve that page instead. Do not create a route. |
| `MANUAL_REVIEW_REQUIRED` | Similar keywords, slug collision or missing language | Resolve with the owner or an SEO reviewer first |
| `MERGE_CANDIDATE` | Existing pages overlap | Decide on consolidation |

Do not translate keyword phrases literally; research each language on its own terms. Without Search Console or keyword-tool data, ownership stays `preliminary`.

## 3. Scaffold (only on CREATE_NEW_PAGE)

Add `--write` to the same command. It creates:
- `content/registry/pages/<id>.ts`: four draft locales with the proposed slugs, plus an `seo` record
- `content/landing/<id>/{fr,de,en,it}.ts`: body stubs containing `TODO` markers

It then regenerates the index files. Nothing is published.

Slug rules:
- lowercase ASCII and hyphens only
- FR has no prefix; DE uses `/de/`, EN uses `/en/` and IT uses `/it/`
- German umlauts become ae/oe/ue (`/de/praemienrechner`)
- never change a slug once published

## 4. Write the French source

Write original, useful content in `content/landing/<id>/fr.ts`, using the `md`, `sections` and `faq` helpers in `content/landing/md.ts`.
- Internal links use `[label](page:<id>)`, which resolves to the right language automatically.
- Use verified Swiss facts only. Check them against BAG/OFSP, FINMA, Fedlex or Priminfo.
- Do not invent premiums, savings, reviews, guarantees, offices or partnerships. Date any deadline and set `reviewBy`.

## 5. Translate DE, EN and IT

Localize the whole page: headings, lists, tables, FAQ, CTAs, form copy, disclaimers and link labels.
- **DE:** Swiss Standard German. Write "ss", never "ß". Use the terms Krankenkasse, Grundversicherung, Zusatzversicherung, Franchise, Selbstbehalt, Offerte and Prämien.
- **EN:** natural English for residents and expats, keeping the Swiss concepts (deductible/franchise, KVG/LAMal, casco).
- **IT:** Swiss Italian (it-CH), formal "Lei". Use the terms LAMal, cassa malati, assicurazione di base, complementare, franchigia, aliquota percentuale, UFSP and NPA. Link the Italian editions of official sources (`bag.admin.ch/it/...`, `priminfo.admin.ch/it/...`) when they exist.
- Every number, date and legal fact must match the source. The validator compares FAQ, links and keywords; also compare the numbers yourself.

## 6. Complete the metadata and SEO record

In `pages/<id>.ts`, fill in for each locale:
- `title` (≤ 70 characters; " | COLOS SA" is appended unless the title contains "COLOS")
- `description` (70–160 characters)
- `label` (used in breadcrumbs and links)

Also set `relatedIds` and `parentId`. In `seo`, fill in the audience, objective, unique value and keywords. Canonical, hreflang, OG, breadcrumbs, sitemap, hub and footer entries are generated for you.

## 7. Review and validate

```bash
npm run seo:validate     # blocking errors must be 0; read every warning
npm run seo:test         # gate regression tests
npm run typecheck && npm run lint
```

Then record the review:
- Set `translationReview: 'owner'` after the owner's sign-off, or `'ai'` after an editorial AI review. `'ai'` keeps a warning.
- Record any accepted overlap in `seo.overlaps` with a decision (`DISTINCT`, `MERGE_CANDIDATE`, …) and a note. Never silence a warning by editing thresholds.

## 8. Publish

Set `status: 'published'` for all four locales together, then run:

```bash
npm run seo:validate -- --update-lock   # records the new published paths
npm run build && npx next start -p 3124
npm run seo:check -- --base=http://localhost:3124
npm run seo:report
```

Lead forms: run `SEO_TEST_DATABASE_URL=<disposable local db> SEO_CHECK_LANDINGS=1 node scripts/check-leads.mjs`. Add the new page to its list first. It never sends real leads: mail is mocked and the database is local.

## 9. Indexing preparation

After deployment:
1. Run `npm run seo:check -- --base=https://colos.ch`.
2. Submit `https://colos.ch/sitemap.xml` in Search Console.
3. Request indexing for the new canonical URLs listed in `docs/seo/reports/sitemap-summary.md`.

Never claim a page is indexed until Search Console shows it.

## Rules that never change

- Only commercially relevant service categories go in the header and footer. SEO landing pages are reached through the hub, parents, related links and bodies.
- Do not create city, canton or keyword-permutation pages without genuine, verified local value.
- Annual topics (premiums, deadlines) update the existing evergreen page. Do not create a page per year.
- Do not use canonical or noindex to hide duplicate content; fix the information architecture instead.
