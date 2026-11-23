'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { useLanguage } from './app-shell'
import { available, localizedHref, pageFor } from '@/lib/localized-routes'

export default function LocalizedLink({ href, ...props }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const { lang } = useLanguage()
  const page = pageFor(href.split(/[?#]/, 1)[0])
  if (page && !available(page, lang)) return null
  return <Link {...props} href={localizedHref(href, lang)} />
}
