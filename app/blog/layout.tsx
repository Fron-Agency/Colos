import type { ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { cx, s } from '@/components/interior/ui'

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main className={cx(s.scope, s.root)}>{children}</main>
      <Footer part="links" />
    </>
  )
}
