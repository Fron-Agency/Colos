import type { MetadataRoute } from 'next'
import { sitemap as entries } from '@/lib/localized-routes'

// Generated from the page registry (content/registry): published, indexable variants only.
// lastmod is only emitted where a real content date is recorded. Language alternates
// (hreflang) are declared in each page's <head>, from the same registry.
export default function sitemap(): MetadataRoute.Sitemap {
  return entries()
}
