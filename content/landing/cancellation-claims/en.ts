import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Preparing insurance cancellations and claims",
  intro: md("Check the recipient, deadlines and paperwork before cancelling a policy or reporting a claim."),
  sections: sections(`
## Check before cancelling
Identify the policy and applicable rules. Check the renewal date, notice deadline and required format. Keep proof of delivery. If you replace a policy, obtain written confirmation of the new cover and start date.

## Prepare a claim notification
Contact the insurer promptly through the channel stated in your contract. Record when the event occurred, take reasonable steps to limit damage and retain evidence and invoices. Check instructions before arranging non-urgent repairs.

[Zurich – example insurer claims channel (French)](https://www.zurich.ch/fr/clientele-entreprises/declaration-de-sinistre)
`),
  form: {
    id: 'cancellation-claims-advice',
    product: 'claims',
    heading: "Ask about the next step",
    intro: [],
    title: "Ask about the next step",
    description: "Include the type of request and any approaching deadline. Leave out claim files and sensitive documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does this enquiry meet a deadline?
A consultation request does not submit a claim or cancel a policy. Send time-sensitive notices to the designated recipient.
`),
  },
  closing: section("## Ask about the next step\nInclude the type of request and any approaching deadline. Leave out claim files and sensitive documents."),
  more: {
    h2: "Related guidance",
    links: [["Switch health insurers", 'page:switch-health']],
  },
}

export default body
