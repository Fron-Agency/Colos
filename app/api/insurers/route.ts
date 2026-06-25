import { validateOrigin } from '@/lib/api-sec'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  if (!validateOrigin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  const { searchParams } = new URL(request.url)
  const location = searchParams.get('location')

  if (!location) {
    return NextResponse.json({ error: 'Location required' }, { status: 400 })
  }

  try {
    const response = await fetch(
      `https://www.priminfo.admin.ch/de/praemien/insurers?location=${encodeURIComponent(location)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; ColossBot/1.0)',
        },
      }
    )

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Upstream fetch failed', status: response.status },
        { status: 502 }
      )
    }

    const data = await response.text()
    return new NextResponse(data, {
      status: 200,
      headers: {
        'Content-Type': response.headers.get('content-type') ?? 'text/html',
        'Cache-Control': 'public, max-age=86400',
        'X-Robots-Tag': 'noindex',
      },
    })
  } catch (err) {
    console.error('[/api/insurers] Error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
