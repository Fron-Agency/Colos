import type { NextRequest } from 'next/server'

export function validateOrigin(request: NextRequest): boolean {
  const allowed = [
    'https://colos.ch',
    'http://localhost:3000',
    process.env.COLOS_STAGING_ORIGIN,
  ]
  if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL)
    allowed.push('https://' + process.env.VERCEL_URL)
  const origin = request.headers.get('origin')
  if (origin) return allowed.includes(origin)
  try {
    return allowed.includes(
      new URL(request.headers.get('referer') ?? '').origin,
    )
  } catch {
    return false
  }
}
