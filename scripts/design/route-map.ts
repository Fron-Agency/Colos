// Route-to-template map for every published (sitemap) URL. Used for the interior redesign QA.
import { pages, available, languages, sitemap } from '../../lib/localized-routes'
const landingBody = (page: { variants: Record<string, { body?: string } | undefined> }, lang: string) => page.variants[lang]?.body

function template(internal: string, hasBody: boolean) {
  if (internal === '/') return 'home'
  if (internal.startsWith('/services/') || internal.startsWith('/advice/')) return hasBody ? 'landing-article' : 'insurance-article'
  return internal.slice(1) || 'home'
}
const rows: { id: string; lang: string; path: string; pageType: string; template: string }[] = []
for (const page of pages)
  for (const lang of languages) {
    const v = available(page, lang)
    if (!v || !page.indexable) continue
    rows.push({ id: page.id, lang, path: v.path, pageType: page.pageType, template: template(page.internal, !!landingBody(page, lang)) })
  }
const inSitemap = new Set(sitemap().map((e: { url: string }) => new URL(e.url).pathname))
const listed = rows.filter((r) => inSitemap.has(r.path))
const counts: Record<string, number> = {}
for (const r of listed) counts[r.template + ' / ' + r.pageType] = (counts[r.template + ' / ' + r.pageType] ?? 0) + 1
if (process.argv.includes('--json')) console.log(JSON.stringify(listed))
else {
  console.log('sitemap URLs:', inSitemap.size, 'mapped:', listed.length)
  console.table(counts)
}
