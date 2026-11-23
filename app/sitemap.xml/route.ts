import { languages, origin, pages } from '@/lib/localized-routes'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

// Plain sitemap: one <loc> per published, indexable URL.
// Language alternates (hreflang) are declared in each page's <head>.
export function GET() {
  const urls = pages
    .filter((page) => page.indexable)
    .flatMap((page) =>
      languages.flatMap((lang) => {
        const v = page.variants[lang]
        return v?.published ? [origin + v.path] : []
      }),
    )

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>`).join('\n')}
</urlset>
`

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
