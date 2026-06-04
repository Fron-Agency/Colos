import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      referralSource,
      subject,
      message,
    } = await req.json()

    const { error } = await resend.emails.send({
      from: "noreply@colos.ch",
      to: ["agron.demiri@colos.ch"],
      subject: "New Contact Form Submission",
      html: `
        <h2>New Lead From colos.ch Website</h2>

        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>

        ${
          phone
            ? `<p><strong>Phone:</strong> ${phone}</p>`
            : ""
        }

        ${
          referralSource
            ? `<p><strong>Referral Source:</strong> ${referralSource}</p>`
            : ""
        }

        ${
          subject
            ? `<p><strong>Subject:</strong> ${subject}</p>`
            : ""
        }

        ${
          message
            ? `
              <p><strong>Message:</strong></p>
              <p>${message.replace(/\n/g, "<br />")}</p>
            `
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