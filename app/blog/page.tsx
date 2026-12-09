import { BlogEmptyState } from '@/components/blog-section'
import { BlogHero } from '@/components/blog-hero'
import { Footer } from '@/components/footer'
import { Breadcrumbs, cx, s, trailFor } from '@/components/interior/ui'
import { pageFor } from '@/lib/localized-routes'
import { localizedMetadata, requestLanguage } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/blog') }

export default async function Blog() {
  const lang = await requestLanguage()
  return (
    <main className={cx(s.scope, s.root)}>
      <div className={s.wrap}>
        <Breadcrumbs trail={trailFor(pageFor('/blog')!, lang)} lang={lang} />
        <BlogHero />
        <BlogEmptyState />
      </div>
      <Footer />
    </main>
  )
}
