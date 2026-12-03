# Keyword ownership and cannibalization prevention

Each indexable concept has an `seo` record in `content/registry/pages/<id>.ts`:
- search intent
- `intentGroup` (one owner per intent group and geographic scope)
- audience, user objective, unique value and conversion objective
- geographic scope
- primary and secondary keywords per locale
- `ownership`: `preliminary` or `verified`
- reviewed `overlaps`

Translations of the same concept do not compete. Only pages within one locale are compared.

## Rules

| Rule | Enforcement |
|---|---|
| One owner per primary keyword per locale and scope | `DUPLICATE_KEYWORD_OWNER`, error |
| One owner per intent group and scope | `DUPLICATE_INTENT_OWNER`, error |
| Every published indexable variant has a primary keyword | `MISSING_PRIMARY_KEYWORD`, error |
| FR/DE/EN/IT keywords of one concept express the same concept | `CLUSTER_KEYWORD_MISMATCH`, warning |
| Similar primary keywords in one locale (token Jaccard ≥ 0.6) | warning; planner returns `MANUAL_REVIEW_REQUIRED` |
| Similar body content in the same insurance line (TF-IDF cosine ≥ 0.52 needs review, ≥ 0.62 is high risk), or ≥ 3 near-identical FAQ questions | `POSSIBLE_CANNIBALIZATION` / `OVERLAP_UNRESOLVED`, warning |

Keyword comparison normalises concepts across languages and synonyms. For example, devis, offre, Offerte and quote all become `quote`; changer, wechseln and switch become `switch`. German compounds are split ("Krankenkassenofferte" becomes health + quote). This is why "Krankenkassenwechsel" is recognised as the switching page's keyword.

Shared industry terms such as "Krankenkasse" or "assurance" are not treated as conflicts. Informational pages may use their parent service page's vocabulary.

Similarity is a review signal, not proof of Google cannibalization. Warnings never delete, redirect or noindex a page automatically.

## Overlap decisions (2026-11-26)

| Pair | Decision | Status |
|---|---|---|
| `health-quote` (DE-09) ~ `health` (DE-06) | MERGE_CANDIDATE | FR/EN quote pages held as drafts. DE content cosine 0.57–0.79; repeated FAQs. Needs a decision: sharpen DE-09 into a short "check an offer" page, or 301 it into DE-06. |
| `health-quote` ~ `calculator` | MANUAL_REVIEW | The calculator's DE meta also invites an "Offerte". |
| `car-quote` (FR-04) ~ `car` (DE-02) | MERGE_CANDIDATE | DE/EN/IT car quote pages held as drafts. Same sections and FAQs. |
| `travel-quote` ~ `travel` | DISTINCT | The service page is the short overview; the quote page is the trip-based guide. |
| `switch-car` ~ `car`, `switch-health` ~ `health` | DISTINCT | Switching process, deadlines and letter. |
| `liability` ~ `household` | DISTINCT | Third-party damage vs own belongings. |
| `lausanne` ~ `home` | DISTINCT | Local Renens office page; does not repeat homepage copy. |
| health guides (family / newborn / newcomers) | DISTINCT | Different user problems that share vocabulary. |

Every record is `preliminary`: no Search Console or keyword-volume data was available. Verify ownership with real query data using `npm run seo:gsc` (see `gsc-monitoring.md`), then set `ownership: 'verified'`.
