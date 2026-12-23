import type { Resend } from 'resend'
import type { leadDetails } from './lead-receipt'
import type { Language } from './translations'

const copy: Record<Language, { subject: string; body: string[]; closing: string; team: string }> = {
  fr: {
    subject: 'Votre demande de conseil en assurance | COLOS',
    body: [
      'Bonjour,',
      'Merci pour votre demande de conseil et pour la confiance que vous accordez à COLOS.',
      'Un conseiller va l’étudier et vous contactera dans les plus brefs délais, par téléphone ou par e-mail.',
      'Si votre demande est urgente, appelez-nous directement au +41 21 552 60 22.',
    ],
    closing: 'Meilleures salutations',
    team: 'L’équipe COLOS',
  },
  de: {
    subject: 'Ihre Anfrage zur Versicherungsberatung | COLOS',
    body: [
      'Guten Tag',
      'Vielen Dank für Ihre Beratungsanfrage und für das Vertrauen, das Sie COLOS entgegenbringen.',
      'Eine Beraterin oder ein Berater wird Ihre Anfrage prüfen und Sie so rasch wie möglich telefonisch oder per E-Mail kontaktieren.',
      'Wenn Ihre Anfrage dringend ist, rufen Sie uns direkt an: +41 21 552 60 22.',
    ],
    closing: 'Freundliche Grüsse',
    team: 'Ihr COLOS-Team',
  },
  en: {
    subject: 'Your insurance advice request | COLOS',
    body: [
      'Hello,',
      'Thank you for your request for advice and for placing your trust in COLOS.',
      'An adviser will review it and contact you as soon as possible, by phone or email.',
      'If your request is urgent, please call us directly on +41 21 552 60 22.',
    ],
    closing: 'Kind regards',
    team: 'The COLOS team',
  },
  it: {
    subject: 'La Sua richiesta di consulenza assicurativa | COLOS',
    body: [
      'Buongiorno,',
      'Grazie per la Sua richiesta di consulenza e per la fiducia che accorda a COLOS.',
      'Un consulente la esaminerà e La contatterà il prima possibile, per telefono o per e-mail.',
      'Se la Sua richiesta è urgente, ci chiami direttamente al +41 21 552 60 22.',
    ],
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
  const { subject, body, closing, team } = copy[lang]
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
