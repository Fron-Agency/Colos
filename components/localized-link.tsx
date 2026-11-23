'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { useLanguage } from './app-shell'
import { localizedHref } from '@/lib/localized-routes'

export default function LocalizedLink({ href, ...props }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const { lang } = useLanguage()
  return <Link {...props} href={localizedHref(href, lang)} />
}
