import type { MetadataRoute } from 'next'
import { languages, origin, pages } from '@/lib/localized-routes'

// One entry per published, indexable URL, generated from the page registry.
// lastmod is only emitted where a real content date is recorded.
// Language alternates (hreflang) are declared in each page's <head>.
export default function sitemap(): MetadataRoute.Sitemap {
  return pages
    .filter((page) => page.indexable)
    .flatMap((page) =>
      languages.flatMap((lang) => {
        const v = page.variants[lang]
        if (!v?.published) return []
        return [
          v.updated
            ? { url: origin + v.path, lastModified: v.updated }
            : { url: origin + v.path },
        ]
      }),
    )
}
