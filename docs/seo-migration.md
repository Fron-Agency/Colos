# COLOS multilingual migration

## Baseline and implementation plan · 23 November 2026

Read-only production GETs returned 200 for all 45 sitemap locations and the three confirmation pages below. The previous June audit predates the current deployment. Each cell is a complete path on https://colos.ch. FR, EN and DE homepages currently omit the terminal slash except for root.

| Page | French | German | English |
|---|---|---|---|
| Home | / | /de | /en |
| Calculator | /calculateur | /de/praemienrechner | /en/calculator |
| Company | /a-propos | /de/ueber-uns | /en/about |
| Services | /assurances | /de/versicherungen | /en/insurance |
| Contact | /contact | /de/kontakt | /en/contact |
| Blog | /blog | /de/blog | /en/blog |
| Privacy | /confidentialite | /de/datenschutz | /en/privacy |
| Legal | /mentions-legales | /de/impressum | /en/legal-notice |
| Confirmation | /merci | /de/danke | /en/thank-you |
| Health | /assurances/assurance-sante | /de/versicherungen/krankenversicherung | /en/insurance/health-insurance |
| Life | /assurances/assurance-vie | /de/versicherungen/lebensversicherung | /en/insurance/life-insurance |
| Legal protection | /assurances/assurance-protection-juridique | /de/versicherungen/rechtsschutzversicherung | /en/insurance/legal-protection-insurance |
| Household | /assurances/assurance-habitation | /de/versicherungen/haushaltsversicherung | /en/insurance/home-insurance |
| Travel | /assurances/assurance-voyage | /de/versicherungen/reiseversicherung | /en/insurance/travel-insurance |
| Pets | /assurances/assurance-animaux | /de/versicherungen/tierversicherung | /en/insurance/pet-insurance |
| Motor | /assurances/assurance-voiture | /de/versicherungen/autoversicherung | /en/insurance/car-insurance |

Next.js App Router serves these through nine physical pages and seven service records. Middleware sets a language header and config rewrites select the physical route. The shell switches language with the router. The dictionaries localize much of the shared UI, but the service bodies, about page, page metadata and home/service JSON-LD are French on translated URLs. The sitemap duplicates the route list, advertises bare language codes and uses hardcoded modification dates. Robots disallows rendering assets. Some blog links point to #. The source contains no Italian dictionary or signed-off collection of the fifteen drafts.

HTTP apex redirected directly to HTTPS (308). Both www variants failed DNS resolution. /contact/ redirected to /contact. /de/ redirected to /de. /fr and recognized /fr-prefixed French paths redirected to their unprefixed counterparts. /services, /about, /calculator, /impressum, /privacy and /thank-you redirected to their corresponding French inventory cells. Each /services/assurance-* redirected to /assurances/assurance-* (308). /it and /en/services/assurance-voiture returned 404. /dp/sample redirected to the homepage before the intended 410 handler. A Google UTM on /contact was removed with 301. Public infrastructure includes /sitemap.xml, /robots.txt, /opengraph-image, favicon and static assets.

The footer posts to /api/contact (Resend). The premium calculator uses /locations.json, /api/get-insurers and /api/premiums, then posts to /api/quote (shared PostgreSQL Quote table plus Resend). Alternate endpoints /api/insurers, /api/premiums-new and /api/lead-contact remain available. The repo has no admin panel UI. No authenticated Search Console, GBP post export, rankings, backlink report, conversions or analytics baseline was supplied. Public search results cannot establish those metrics.

### Decisions before implementation

1. Preserve the published French hub, legal, calculator, contact and company paths and their existing aliases. Use the requested historical /services/ detail paths with the French slugs intact. Flatten only the registered German and English detail addresses. Keep the French prefixed aliases the existing matcher accepted. Locale roots gain the specified slash. For previously cached reverse permanent redirects, validate the CDN and a returning browser before release.
2. Replace middleware/config rewrites with one Next.js 16 proxy and a shared registry for destinations, aliases, publication, metadata and alternatives. Add genuine Italian content on selected equivalent pages. Only release new editorial entries after review. Keep the independent liability topic distinct from household contents. Handle quotation intent through the existing category-aware form when a second page adds no distinct service.
3. Keep existing page components and the form delivery paths. Localize the hardcoded page sections, scope the language selector, correct structured data, and retain campaign context across navigation. Keep private fields out of conversion telemetry.
4. Check local production-build HTML, all canonical and legacy URLs, unknown paths, reciprocal alternatives, sitemap, form validation and successful delivery using isolated fixtures. Require staging receipt in the business systems, real DNS, editorial sign-off and production indexing checks before deploying.
