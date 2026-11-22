import Homepage from '@/components/homepage'
import { notFound } from 'next/navigation'
import { findGuide, guideMetadata, InsuranceGuide } from '@/components/insurance-guide'
import { guidePaths } from '@/lib/guide-routes'

type Props = { params: Promise<{ guide: string[] }> }

export const dynamicParams = false
export function generateStaticParams() {
  return guidePaths.filter(path => path !== '/').map(path => ({ guide: path.slice(1).split('/') }))
}

async function loadGuide(params: Props['params']) {
  const { guide } = await params
  return findGuide('/' + guide.join('/')) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  return guideMetadata(await loadGuide(params))
}

export default async function Page({ params }: Props) {
  const guide = await loadGuide(params)
  return guide.path === '/de' ? <Homepage lang="de" /> : <InsuranceGuide guide={guide} />
}
