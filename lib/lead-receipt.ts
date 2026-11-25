import { randomUUID } from 'node:crypto'
import { prisma } from './prisma'
import { campaignFields } from './lead-attribution'
import { matchLocalizedPath, origin } from './localized-routes'

export function leadDetails(raw: unknown, fallback: 'calculator' | 'contact') {
  const input =
    raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const field = (name: string) =>
    typeof input[name] === 'string' ? input[name].slice(0, 120) : ''
  const path = field('page_url')
  const current =
    matchLocalizedPath(
      path.startsWith(origin + '/') ? path.slice(origin.length) : '',
    ) ??
    matchLocalizedPath(fallback === 'calculator' ? '/calculateur' : '/contact')!
  const landing = matchLocalizedPath(
    field('landing_page') || current.variant.path,
  )
  const campaign = Object.fromEntries(
    campaignFields.map((key) => [key, field(key)]),
  )
  const google = campaign.utm_source.toLowerCase() === 'google'
  let source = 'direct'
  if (google && /^gbp(?:_|$)/i.test(campaign.utm_campaign))
    source = 'google_business_profile'
  else if (google && campaign.utm_medium.toLowerCase() === 'organic')
    source = 'google_organic'
  else if (campaign.utm_source) source = 'campaign'
  else if (/(^|\.)google\.(ch|com|de|fr|it|co\.uk)$/.test(field('referrer')))
    source = 'google_organic'
  else if (field('referrer') && field('referrer') !== 'colos.ch')
    source = 'referral'

  const submitted = field('submitted_at')
  const timestamp = Number.isFinite(Date.parse(submitted))
    ? new Date(submitted)
    : new Date()
  return {
    lead_id:
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        field('lead_id'),
      )
        ? field('lead_id')
        : randomUUID(),
    lead_source: source,
    landing_page: landing?.variant.path ?? current.variant.path,
    page_id: current.page.id,
    page_url: origin + current.variant.path,
    locale: current.lang + '-CH',
    insurance_category:
      field('insurance_category') ||
      current.page.category ||
      'general_health_question',
    utm_source: campaign.utm_source,
    utm_medium: campaign.utm_medium,
    utm_campaign: campaign.utm_campaign,
    utm_content: campaign.utm_content,
    submitted_at: timestamp.toISOString(),
  }
}

export function escapeHtml(value: unknown) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (ch) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        ch
      ]!,
  )
}

export function attributionHtml(details: ReturnType<typeof leadDetails>) {
  return (
    '<dl>' +
    Object.entries(details)
      .map(
        ([key, value]) =>
          '<dt>' + key + '</dt><dd>' + escapeHtml(value) + '</dd>',
      )
      .join('') +
    '</dl>'
  )
}

// A confirmed delivery is the conversion. Keep analytics independent of contact details and quote contents.
export async function recordLead(details: ReturnType<typeof leadDetails>) {
  try {
    await prisma.leadConversion.createMany({
      skipDuplicates: true,
      data: {
        leadId: details.lead_id,
        source: details.lead_source,
        landingPage: details.landing_page,
        pageId: details.page_id,
        locale: details.locale,
        campaign: details.utm_campaign,
        submittedAt: new Date(details.submitted_at),
      },
    })
  } catch {
    console.error('Lead conversion persistence failed', details.lead_id)
  }
}
