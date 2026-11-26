import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of FR-04 « devis assurance auto ». Not published until reviewed.
// Quote-request intent; the general page stays /en/car-insurance.
const body: LandingBody = {
  h1: "Request a car insurance quote",
  intro: md("Tell COLOS which vehicle you want to insure and what cover you need. You can also enquire about a vehicle you are considering buying.\n> Request my car quote"),
  sections: [],
  form: {
    id: 'car-insurance-quote',
    heading: 'Request your car insurance quote',
    intro: [],
    title: 'Your car insurance request',
    description:
      'Give us some information about your vehicle and the cover you are looking for. The COLOS team can contact you to clarify your request.',
    topicLabel: 'Type of request',
    topics: [
      'Insure a new car',
      'Compare my current insurance',
      'Switch car insurance',
      'Review an existing quote',
      'Other question',
    ],
    postcode: true,
    submit: 'Send my car insurance request',
    disclaimer: [
      'In your message, you can mention the vehicle make and model and the cover you are looking for (liability, partial comprehensive, fully comprehensive or not sure yet).',
      'Submitting the form is a contact request. It does not automatically produce a personalised quote, guarantee a premium or conclude a contract.',
      'Please avoid sending sensitive personal documents at this first contact.',
    ],
  },
  after: sections("## Preparing your enquiry\nThe make, model, year of first registration and any lease help a broker understand your request. If you are unsure about cover, describe what you would like to protect."),
  faq: {
    h2: 'Frequently asked questions about car insurance quotes in Switzerland',
    items: faq("### Do I need to choose a deductible now?\nYou can leave the amount open and ask the broker to discuss it with you.\n### What if I already have an offer?\nMention the points you want to compare, such as the deductible or vehicle damage cover. Keep the documents for your conversation with the broker."),
  },
  closing: section(`
## Your car deserves cover that fits your needs
Have you just bought a vehicle, want to review your current premium or are looking for different car insurance?
Start with a simple request. Tell us about your situation and the cover you are interested in. COLOS SA can contact you to clarify the next steps.
> Request my car insurance quote
~ Contact request with no obligation to sign up. No automatic price and no guaranteed savings.
`),
  more: {
    h2: 'More information',
    links: [
      ['Car insurance', 'page:car'],
      ['Switching car insurance', 'page:switch-car'],
      ['All our insurance', 'page:services'],
      ['Contact us', 'page:contact'],
      ['Privacy policy', 'page:privacy'],
    ],
  },
}

export default body
