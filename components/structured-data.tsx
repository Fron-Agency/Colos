import { pageFor, type Language, type Page } from '@/lib/localized-routes'
import { requestLanguage } from '@/lib/request-language'
import { serializeJsonLd, structuredData } from '@/lib/structured-data'

// The page's JSON-LD, server-rendered from the central generator (lib/structured-data.ts).
// Pass the registry page (templates) or its internal route (standalone pages).
export async function PageStructuredData({ page, internal, lang }: { page?: Page; internal?: string; lang?: Language }) {
  const language = lang ?? (await requestLanguage())
  const target = page ?? (internal ? pageFor(internal) : undefined)
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData(target, language)) }}
    />
  )
}
