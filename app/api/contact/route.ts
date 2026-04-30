import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const { firstName, lastName, email, phone } = await req.json()

    const { error } = await resend.emails.send({
      from: "noreply@colos.ch", // must be your verified domain
      to: ["agron.demiri@colos.ch"], // where you receive
      subject: "New Newsletter Subscription",
      html: `
      <h3>New Lead From colos.ch Website</h3>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      `,
    })

    if (error) {
      return Response.json({ error }, { status: 400 })
    }

    return Response.json({ success: true })
  } catch (err) {
    return Response.json({ error: "Something went wrong" }, { status: 500 })
  }
}