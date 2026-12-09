# Structured data and Google reviews

All JSON-LD on colos.ch comes from one generator, `lib/structured-data.ts`. Pages render it with `<PageStructuredData>` (`components/structured-data.tsx`). Templates and pages never write their own JSON-LD.

## How a page gets its schema

The generator reads only:

- the page registry (`content/registry`): canonical URL, title, description, language, page type, parent;
- the catalogue (`content/registry/catalogue.ts`): which pages are insurance products or brokerage services;
- the visible content: the landing body FAQ, the short service FAQ (`lib/coverage-content.ts`) and the homepage FAQ (`lib/translations.ts`);
- the verified company facts (`lib/company.ts`).

Service, guide, quote and local pages render through `components/landing-article.tsx` or `components/insurance-article.tsx`. Both templates call the generator. A new page added to the registry and the catalogue (`npm run content:plan`) therefore gets its schema in all four languages without code changes. `npm run seo:schema` includes a fixture that proves this.

## Entities

| Entity | `@id` | Where |
|---|---|---|
| Company: `InsuranceAgency` (a `LocalBusiness` and `Organization` subtype) | `https://colos.ch/#organization` | every page; identical in all four languages except the localized description and office names |
| Website | `https://colos.ch/#website` | every page |
| Logo (`ImageObject`) | `https://colos.ch/#logo` | inside the company entity |
| Renens sales office (`Place`, business address) | `https://colos.ch/#office-renens` | inside the company entity |
| Evionnaz registered office (`Place`) | `https://colos.ch/#headquarters` | inside the company entity |
| Page: `WebPage`, `CollectionPage`, `AboutPage` or `ContactPage`, plus `FAQPage` when the page shows a FAQ | `<canonical>#webpage` | every indexable page |
| `BreadcrumbList` (same trail as the visible breadcrumbs) | `<canonical>#breadcrumb` | every page except the homepage |
| `Service` | `<canonical>#service` | insurance products, brokerage services, the Lausanne page |
| `SoftwareApplication` + `WebApplication` | `<canonical>#application` | the calculator only (the only page with the working calculator) |
| `OfferCatalog` (one sub-catalogue per category, offers point to each `#service`) | `<canonical>#catalogue` | insurance catalogue page |
| `BlogPosting` | `<canonical>#article` | blog articles (`BLOG_ARTICLE`); none exist yet |

Guides and quote pages are `about` the `#service` of their insurance line.

### Deliberately not used

- **`FinancialProduct`:** COLOS brokers insurance, it does not issue it. Modelling a policy as a COLOS financial product would misattribute it, so insurance lines are `Service` entities provided by COLOS.
- **`Product` for services:** never used to obtain review stars.
- **`priceRange`:** advice and quotes are free, so a price range would not be meaningful.
- **`BlogPosting` on the blog index:** the blog has no articles yet (`seo:check` fails on article schema there).

## Reviews and ratings

| Rule | Implementation |
|---|---|
| Company rating is shown visibly, attributed to COLOS SA and Google | `components/google-rating.tsx`: homepage trust section and the hero of every catalogue product/service page |
| One data source for the whole site | `lib/company-rating.ts` `getCompanyRating()` |
| No self-serving review markup | no `aggregateRating` or `review` on the company, website, pages or services (`seo:schema` fails otherwise) |
| Company rating never reused for an entity | the component says "overall rating of the company COLOS SA, across all services"; the generator never reads it |
| Entity-specific ratings | `content/company/entity-ratings.ts` (empty). Only genuine reviews collected for that entity and visible on its page. Only the calculator (`SoftwareApplication`) is review-eligible; services stay `Service`. |

### Rating source and synchronization

1. **Google Places API (New)**, when `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` are set (server-only environment variables). The site calls Place Details with field mask `rating,userRatingCount,googleMapsUri`, with a 2.5 s timeout.
   - Caching: Google's Places API policies let you store the place ID indefinitely and coordinates for 30 days. They do not list rating or review count as cacheable. The default is therefore no shared cache: one call per page render, deduplicated within the request. `GOOGLE_PLACES_REVALIDATE_SECONDS` turns on a shared cache only if your own review of the current Google Maps Platform Service Specific Terms allows it.
   - Cost: rating and review count are billed per Place Details call. Check the expected page views against the Google Maps Platform pricing before enabling.
   - Attribution: the component shows "Google Maps" (`translate="no"`, not wrapped or re-capitalized), the review notice, and a link to `googleMapsUri`.
2. **Manual record**: `content/company/google-rating.ts`, the only place the numbers may be written. It is used when the API is not configured or fails. It is shown only until its `reviewBy` date (at most 30 days after `checkedOn`); after that the rating disappears everywhere until someone checks it again.

Find the place ID once (an API key is needed):

```sh
curl -s -X POST https://places.googleapis.com/v1/places:searchText \
  -H "Content-Type: application/json" -H "X-Goog-Api-Key: $GOOGLE_PLACES_API_KEY" \
  -H "X-Goog-FieldMask: places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.googleMapsUri" \
  -d '{"textQuery":"COLOS SA, Rue de Lausanne 75, 1020 Renens"}'
```

Check that the result is the COLOS SA profile at Rue de Lausanne 75, 1020 Renens, then set `GOOGLE_PLACE_ID`.

## Company facts

`lib/company.ts` holds only verified values: legal name, UID, FINMA number, telephone, email, both addresses and the logo. These fields stay empty until a verified value exists, and the generator emits them automatically once filled:

| Field | Why it is empty |
|---|---|
| `salesOffice.geo` (GeoCoordinates) | no verified coordinates (take them from the Google Business Profile or swisstopo, with the source) |
| `openingHours` | opening hours are not published on colos.ch |
| `sameAs` | no official social or directory profile is linked from colos.ch |
| Italian in `availableLanguage` | not confirmed that advice is given in Italian |

## Validation

| Command | Checks |
|---|---|
| `npm run seo:schema` | All published variants: unique `@id`s, resolved references, one identical company entity in four languages, page type per architecture type, canonical URL, language, breadcrumbs equal to the visible ones and published, FAQ equal to the visible FAQ, Service on every catalogue page, calculator-only application, no rating markup, and the new-page fixture. Exits 1 on errors and lists the non-critical warnings that cannot be resolved with verified data. |
| `npm run seo:schema -- --vocab=<schemaorg-current-https.jsonld>` | Also checks every type and property against the official schema.org vocabulary (download it from `https://schema.org/version/latest/schemaorg-current-https.jsonld`). |
| `npm run seo:schema -- --dump=<dir>` | Writes each page's graph as JSON, e.g. to paste into the Rich Results Test. |
| `npm run seo:check -- --base=<url>` | Served pages, including the BreadcrumbList. |

Known non-critical items:

- The calculator's `SoftwareApplication` is valid schema.org. It is not eligible for the Google Software App rich result, which requires `aggregateRating` or `review`. No genuine calculator reviews exist.
- Google shows FAQ rich results only for well-known government and health sites, so `FAQPage` markup describes the page but is unlikely to produce a rich result.
- The four LocalBusiness fields in the table above.
