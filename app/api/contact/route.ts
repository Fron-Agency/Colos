import { validateOrigin } from '@/lib/api-sec'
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

    const { error } = await resend.emails.send({
      from: 'noreply@colos.ch',
      to: ['agron.demiri@colos.ch'],
      subject: 'New Contact Form Submission from COLOS.CH',
      html: `
        <h2>New Lead From colos.ch Website</h2>
        <p><strong>Name:</strong> ${firstName ?? ''} ${lastName ?? ''}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        ${referralSource ? `<p><strong>Referral Source:</strong> ${referralSource}</p>` : ''}
        ${message ? `<p><strong>Message:</strong></p><p>${String(message).replace(/\n/g, '<br />')}</p>` : ''}
      `,
    })

    if (error) {
      console.error('[/api/contact] Resend error:', error)
      return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[/api/contact] Unexpected error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Explicitly reject GET, PUT, DELETE etc.
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}
