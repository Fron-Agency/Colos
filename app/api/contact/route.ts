import { leadDetails, escapeHtml, attributionHtml, recordLead } from '@/lib/lead-receipt'
import { sendLeadConfirmation } from '@/lib/lead-confirmation'
import { validateOrigin } from '@/lib/api-sec'
import { isSupportedCategory } from '@/lib/health-intents'
import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  if (!validateOrigin(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  try {
    const body = await req.json()
    const { firstName, lastName, email, phone, referralSource, message } = body

    // Minimal field validation — prevents Resend from throwing on empty payloads
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
    }
    if (typeof phone !== 'string' || !/[0-9]/.test(phone)) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 })
    }

    const details = leadDetails(body.attribution, 'contact')
    // Accept only the enquiry types offered by the public forms.
    if (!isSupportedCategory(details.insurance_category)) {
      return NextResponse.json({ error: 'Unsupported insurance category' }, { status: 400 })
    }
    const { error } = await resend.emails.send({
      from: 'noreply@colos.ch',
      to: ['agron.demiri@colos.ch'],
      subject: 'New Contact Form Submission from COLOS.CH',
      html: `
        <h2>New Lead From colos.ch Website</h2>
        <p><strong>Category:</strong> ${escapeHtml(details.insurance_category)}</p>
        <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        ${referralSource ? `<p><strong>Referral Source:</strong> ${escapeHtml(referralSource)}</p>` : ''}
        ${message ? `<p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>` : ''}
        ${attributionHtml(details)}
      `,
    }, { idempotencyKey: 'contact/' + details.lead_id })

    if (error) {
      console.error('[/api/contact] Resend error:', error)
      return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
    }

    await recordLead(details)
    await sendLeadConfirmation(resend, email, details)
    return NextResponse.json({ success: true, lead_id: details.lead_id })
  } catch (err) {
    console.error('[/api/contact] Unexpected error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Explicitly reject GET, PUT, DELETE etc.
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}
