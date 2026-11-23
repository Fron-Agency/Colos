'use client'

import { useReportWebVitals } from 'next/web-vitals'

const report: Parameters<typeof useReportWebVitals>[0] = (metric) => {
  if (
    process.env.NEXT_PUBLIC_WEB_VITALS !== '1' ||
    !['LCP', 'INP', 'CLS'].includes(metric.name)
  )
    return
  const body = JSON.stringify({
    metric: metric.name,
    value: metric.value,
    locale: document.documentElement.lang,
  })
  navigator.sendBeacon(
    '/api/vitals',
    new Blob([body], { type: 'application/json' }),
  )
}

export function WebVitals() {
  useReportWebVitals(report)
  return null
}
