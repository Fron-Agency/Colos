import type { Resend } from 'resend'
import type { leadDetails } from './lead-receipt'
import type { Language } from './translations'

// Office hours in Swiss time, Monday to Friday. Change them here. Public holidays are not covered.
const OPENS = 8
const CLOSES = 18

export function isOfficeOpen(date: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).formatToParts(date)
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ''
  const hour = Number(part('hour'))
  return !['Sat', 'Sun'].includes(part('weekday')) && hour >= OPENS && hour < CLOSES
}

// Replaced by the open or closed sentence.
const WHEN = '{when}'

const copy: Record<Language, { subject: string; body: string[]; open: string; closed: string; closing: string; team: string }> = {
  fr: {
    subject: 'Nous avons bien reçu votre demande | COLOS',
    body: [
      'Bonjour,',
      'Merci pour votre demande. Nous l’avons bien reçue.',
      WHEN,
      'Vous pouvez aussi nous joindre au +41 21 552 60 22 ou en répondant à cet e-mail.',
    ],
    open: 'Nous vous contacterons dès que nous serons disponibles, en général dans les 5 à 15 minutes.',
    closed: 'Nos bureaux sont actuellement fermés. Nous vous contacterons dès leur réouverture.',
    closing: 'Meilleures salutations',
    team: 'L’équipe COLOS',
  },
  de: {
    subject: 'Wir haben Ihre Anfrage erhalten | COLOS',
    body: [
      'Guten Tag',
      'Vielen Dank für Ihre Anfrage. Wir haben sie erhalten.',
      WHEN,
      'Sie erreichen uns auch unter +41 21 552 60 22 oder indem Sie auf diese E-Mail antworten.',
    ],
    open: 'Wir melden uns bei Ihnen, sobald wir frei sind, in der Regel innerhalb von 5 bis 15 Minuten.',
    closed: 'Unser Büro ist zurzeit geschlossen. Wir melden uns bei Ihnen, sobald wir wieder geöffnet haben.',
    closing: 'Freundliche Grüsse',
    team: 'Ihr COLOS-Team',
  },
  en: {
    subject: 'We have received your request | COLOS',
    body: [
      'Hello,',
      'Thank you for your request. We have received it.',
      WHEN,
      'You can also call us on +41 21 552 60 22 or reply to this email.',
    ],
    open: 'We will contact you as soon as we are free, usually within 5 to 15 minutes.',
    closed: 'Our office is closed at the moment. We will contact you as soon as we reopen.',
    closing: 'Kind regards',
    team: 'The COLOS team',
  },
  it: {
    subject: 'Abbiamo ricevuto la Sua richiesta | COLOS',
    body: [
      'Buongiorno,',
      'Grazie per la Sua richiesta. L’abbiamo ricevuta.',
      WHEN,
      'Può anche chiamarci al +41 21 552 60 22 o rispondere a questa e-mail.',
    ],
    open: 'La contatteremo appena saremo disponibili, di solito entro 5-15 minuti.',
    closed: 'I nostri uffici sono attualmente chiusi. La contatteremo appena riapriranno.',
    closing: 'Cordiali saluti',
    team: 'Il team COLOS',
  },
}

// Automatic reply to the person who sent the request. Call it only once the team's email is
// accepted. It never throws: a failed confirmation must not turn a delivered lead into an error.
// The text is fixed and repeats nothing from the form, so the endpoint cannot relay a stranger's
// message to someone else's inbox.
export async function sendLeadConfirmation(resend: Resend, email: unknown, details: ReturnType<typeof leadDetails>) {
  if (typeof email !== 'string') return
  const to = email.trim()
  if (to.length > 200 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(to)) return
  const lang = details.locale.slice(0, 2) as Language
  const { subject, body: lines, open, closed, closing, team } = copy[lang]
  // submitted_at stays the same when a request is retried, so the idempotent email does too.
  const when = isOfficeOpen(new Date(details.submitted_at)) ? open : closed
  const body = lines.map((line) => (line === WHEN ? when : line))
  try {
    const { error } = await resend.emails.send({
      from: 'COLOS <info@colos.ch>',
      to: [to],
      subject,
      html: `<!DOCTYPE html><html lang="${lang}-CH"><body style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#333;max-width:600px;margin:0 auto;padding:20px">${body.map((line) => `<p>${line}</p>`).join('')}<p>${closing}<br />${team}</p></body></html>`,
      text: [...body, `${closing}\n${team}`].join('\n\n'),
    }, { idempotencyKey: 'confirmation/' + details.lead_id })
    if (error) console.error('Lead confirmation email failed', details.lead_id, error.name)
  } catch {
    console.error('Lead confirmation email failed', details.lead_id)
  }
}
