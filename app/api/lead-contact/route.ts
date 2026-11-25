import { Resend } from "resend"
import type { NextRequest } from "next/server"
import { validateOrigin } from "@/lib/api-sec"
import { escapeHtml } from "@/lib/lead-receipt"

const resend = new Resend(process.env.RESEND_API_KEY)

// Legacy endpoint (no longer called by the site). Same origin check as /api/contact so it
// cannot be used to send emails from outside colos.ch; the country filter applies in proxy.ts.
export async function POST(req: NextRequest) {
  if (!validateOrigin(req)) {
    return Response.json({ error: "Unauthorized" }, { status: 403 })
  }
  try {
    const {
      email,
      phone,
    } = await req.json()

    const { error } = await resend.emails.send({
      from: "info@colos.ch",
      to: ["agron.demiri@colos.ch"],
      subject: "New Lead from Calculator",
      html: `
        <h2>New Calculator Lead From colos.ch Website</h2>

        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>

        ${
          email
            ? `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`
            : ""
        }
      `,
    })

    if (error) {
      return Response.json({ error }, { status: 400 })
    }

    return Response.json({ success: true })
  } catch (err) {
    console.error(err)
    return Response.json(
      { error: "Something went wrong" },
      { status: 500 }
    )
  }
}