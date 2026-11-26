import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of DE-09 « krankenkassenofferte ». Not published until reviewed.
const body: LandingBody = {
  h1: "Request or review a health insurance offer",
  intro: md("Do you need a quote, or have you received an offer you want to discuss? Tell COLOS whether your question concerns basic cover, supplementary insurance or a particular offer.\n> Discuss my health insurance offer"),
  sections: [],
  form: {
    id: 'health-insurance-quote-request',
    heading: 'Request your health insurance quote from COLOS',
    intro: [],
    title: 'Which insurance would you like to review?',
    description: 'Choose your request and leave your contact details. COLOS can then contact you personally.',
    topicLabel: 'My request',
    topics: [
      'Basic insurance',
      'Supplementary insurance',
      'Review an existing quote',
      'Basic and supplementary insurance',
      'I am not sure yet',
    ],
    postcode: false,
    submit: 'Send my request',
    disclaimer: [
      'By submitting, you allow COLOS to contact you about your request. No existing insurance is cancelled, no new insurance is taken out and no automatic quote is created.',
      'Please do not enter diagnoses, medical documents or other sensitive health information here.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about health insurance quotes',
    items: faq("### Can I discuss two offers I have received?\nYes. Mention the differences you want to understand. Leave diagnoses and insurance membership numbers out of the form.\n### What happens after I submit the request?\nCOLOS receives the enquiry and can contact you about the offer. Your current policy continues on its existing terms."),
  },
  after: sections("## Preparing a question about an offer\nIdentify what you want to clarify, such as doctor choice, the deductible or an additional benefit. Your contact details and a brief question are sufficient for the initial enquiry. Keep the documents for the conversation."),
  closing: section(`
## Do you have questions about a health insurance quote?
Perhaps you mainly want to review your monthly premium. Perhaps you are looking for supplementary insurance or already have an offer you would like to understand better.
You don’t have to make a decision yet.
Briefly describe your request to COLOS. This makes it possible to clarify which support is right for you.
> Request a health insurance quote now
~ Personal contact request. No automatic premium calculation, no guaranteed savings and no insurance contract.
`),
  more: {
    h2: 'More information',
    links: [
      ['Health insurance advice in Switzerland', 'page:health'],
      ['Switching health insurance', 'page:switch-health'],
      ['All insurance services', 'page:services'],
      ['Contact COLOS', 'page:contact'],
      ['About COLOS', 'page:about'],
      ['Legal information', 'page:legal'],
    ],
  },
}

export default body
