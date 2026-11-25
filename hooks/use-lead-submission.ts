'use client'

import { useRef } from 'react'
import { submissionContext } from '@/lib/lead-attribution'
import { pushDataLayer } from '@/lib/gtm'

// Keep the key across a failed attempt. Edited requests and subsequent submissions get a new key.
export function useLeadSubmission() {
  const attempt = useRef<{ signature: string; id: string; at: string } | null>(
    null,
  )
  const pending = useRef(false)
  return async (
    url: string,
    body: Record<string, unknown>,
    category: string,
  ) => {
    if (pending.current) throw new Error('Submission in progress')
    pending.current = true
    try {
      const signature = JSON.stringify([url, body, category])
      if (attempt.current?.signature !== signature) {
        attempt.current = {
          signature,
          id: crypto.randomUUID(),
          at: new Date().toISOString(),
        }
      }
      const { id, at } = attempt.current
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...body,
          attribution: submissionContext(category, id, at),
        }),
      })
      const result = await response.json().catch(() => ({}))
      // 'region_not_supported' (country filter in proxy.ts) lets the form show a specific message.
      if (!response.ok || result.success !== true)
        throw new Error(
          result.error === 'region_not_supported'
            ? 'region_not_supported'
            : 'Submission failed',
        )
      attempt.current = null
      // Conversion signal for Tag Manager (GA4 "generate_lead"). No contact details.
      pushDataLayer({
        event: 'generate_lead',
        form_endpoint: url,
        insurance_category: category || 'other',
        page_path: window.location.pathname,
      })
      return result
    } finally {
      pending.current = false
    }
  }
}
