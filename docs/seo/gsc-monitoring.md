# Search Console monitoring

Actual ranking cannibalization has **not** been verified: no Search Console data was available on 2026-11-26.

## Measuring qualified organic enquiries

Each successfully delivered consultation or calculator quote has one first-party `LeadConversion` row keyed by the lead ID in the broker’s email. The row carries the first landing URL, submission language and page, broad product line and request type. A broker or trusted CRM can record `qualifiedAt` against that ID after confirming the request is genuine, contactable and within the relevant service scope. It remains null until there is a confirmed outcome. Historical rows keep unknown dimensions. The site has no connected qualification feed.

Run [the monthly organic lead report](../../scripts/seo/organic-leads.sql) on an approved reporting database. It counts delivered and recorded qualified enquiries by landing page, language and insurance line. Track the coverage of broker feedback alongside this count. Search traffic includes recognised search referrers and tagged organic entries. Google Business Profile, paid traffic and unattributed visits are reported separately from organic search. Missing referrers can undercount organic visits.

For consented web analytics, configure the existing GTM container to forward the following custom data-layer events through consent-aware tags. Use the event dimensions supplied by the site. Disable automatic GA4 form interaction measurement for these forms to avoid parallel events and accidental collection of field data.

| Event | Trigger | Use |
|---|---|---|
| `enquiry_cta` | Click on a marked enquiry or calculator action | CTA interaction |
| `enquiry_start` | First changed field of the enquiry or calculation | Form start |
| `calculator_complete` | First successful comparison returning premiums | Completed comparison |
| `generate_lead` | API confirms delivery of a consultation or calculator quote | Successful submission |

Use the proportion of measured organic sessions with a delivered enquiry as the organic session conversion rate. Use the same analytics population for numerator and denominator. Monthly GSC clicks and impressions diagnose commercial keyword visibility, indexing and reach. Broker qualification stays in first-party reporting. Only registered page dimensions, broad insurance lines, source classes and form type belong in these custom analytics events. Exclude text fields, identifiers, campaign values and calculator inputs.

## Monthly process

1. **Export** query × page data for the last 3 months, filtered to Switzerland, with clicks, impressions, CTR and position. Optionally include country, device and date.
   - The UI's separate Queries and Pages tabs are not enough.
   - Use the Search Console API, Looker Studio, or the free "Search Analytics for Sheets" add-on, then save the result as CSV.
2. **Run** `npm run seo:gsc -- --file=<export.csv> [--min-impressions=20] [--min-share=0.1]`.
3. **Read** `docs/seo/reports/gsc-overlap.csv`. Each flagged query lists the competing URLs and page IDs, their impression share, clicks and positions, the intended keyword owner, and whether that owner is ranking.
4. **Decide**, for each flagged query:
   - Do the pages serve different intents? Then keep both and sharpen the differentiation and anchors.
   - Is the owner missing from the ranking pages? Then strengthen the owner's content and internal links that use this anchor.
   - Same user objective and fragmented clicks? Then consolidate into the owner. Merge the content, 301 the other URL via its `aliases`, and update the lock.
   - Rankings in the wrong language? Then check hreflang. This is not cannibalization.
5. **Record** each decision in `seo.overlaps` and set `ownership: 'verified'` for keywords confirmed by the data.

Several ranking URLs for one query do not by themselves prove harmful cannibalization. Never delete or redirect pages on overlap data alone.
