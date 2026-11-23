import { NextRequest } from 'next/server'
import { validateOrigin } from '@/lib/api-sec'

export async function POST(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_WEB_VITALS !== '1')
    return new Response(null, { status: 404 })
  if (!validateOrigin(request)) return new Response(null, { status: 403 })
  const value = await request.json().catch(() => null)
  if (
    !value ||
    !['INP', 'LCP', 'CLS'].includes(value.metric) ||
    !Number.isFinite(value.value) ||
    value.value < 0 ||
    !['fr-CH', 'de-CH', 'it-CH', 'en-CH'].includes(value.locale)
  )
    return new Response(null, { status: 400 })
  console.info(
    JSON.stringify({
      event: 'web_vital',
      metric: value.metric,
      value: value.value,
      locale: value.locale,
    }),
  )
  return new Response(null, { status: 204 })
}
