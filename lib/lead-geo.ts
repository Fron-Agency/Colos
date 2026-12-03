// Country filter for lead submissions (contact form, calculator quote).
//
// Only form POSTs are filtered: pages stay reachable from everywhere, so search engines
// (which crawl from the US) and visitors abroad can still read the site and call or email COLOS.
//
// The country comes from Vercel's `x-vercel-ip-country` header (ISO 3166-1 alpha-2), which
// Vercel sets from the client IP. Override the list without a code change with the
// LEAD_ALLOWED_COUNTRIES environment variable, e.g. "CH,LI,FR,DE,AT,IT".

export const leadEndpoints = ['/api/contact', '/api/quote', '/api/lead-contact']

const defaultCountries = [
  // Switzerland and Liechtenstein
  'CH', 'LI',
  // Neighbouring countries
  'FR', 'DE', 'AT', 'IT',
  // Nearby Western Europe
  'BE', 'NL', 'LU', 'MC',
  // Large communities living in Switzerland
  'PT', 'ES',
  // Balkans
  'SI', 'HR', 'BA', 'RS', 'ME', 'XK', 'AL', 'MK', 'BG', 'GR', 'RO',
]

export function allowedLeadCountries(): string[] {
  const configured = process.env.LEAD_ALLOWED_COUNTRIES?.split(',')
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean)
  return configured?.length ? configured : defaultCountries
}

// Returns the visitor's country, or undefined when unknown (local development, or Vercel
// could not locate the IP). Unknown countries are let through so a lookup gap never
// loses a genuine customer; blocked attempts are logged for monitoring.
export function leadCountry(headers: Headers): string | undefined {
  return headers.get('x-vercel-ip-country')?.trim().toUpperCase() || undefined
}

export function isLeadCountryAllowed(country: string | undefined) {
  return !country || allowedLeadCountries().includes(country)
}

// Shown by the forms when a submission is refused by the country filter.
export const regionBlockedMessage = {
  fr: 'Les demandes en ligne sont acceptées uniquement depuis la Suisse et les pays européens voisins. Si vous êtes à l’étranger ou utilisez un VPN, appelez-nous au +41 21 552 60 22 ou écrivez à info@colos.ch.',
  de: 'Online-Anfragen sind nur aus der Schweiz und den umliegenden europäischen Ländern möglich. Wenn Sie im Ausland sind oder ein VPN nutzen, rufen Sie uns an (+41 21 552 60 22) oder schreiben Sie an info@colos.ch.',
  en: 'Online requests are accepted only from Switzerland and nearby European countries. If you are abroad or using a VPN, call us on +41 21 552 60 22 or email info@colos.ch.',
  it: 'Le richieste online sono accettate solo dalla Svizzera e dai Paesi europei vicini. Se si trova all’estero o utilizza una VPN, ci chiami al +41 21 552 60 22 o scriva a info@colos.ch.',
}
