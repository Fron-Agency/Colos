import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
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

        <p><strong>Phone:</strong> ${phone}</p>

        ${
          email
            ? `<p><strong>Email:</strong> ${email}</p>`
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