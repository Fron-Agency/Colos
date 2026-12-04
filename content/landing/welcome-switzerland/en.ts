import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Welcome to Switzerland: insurance when relocating",
  intro: md("Plan insurance for your home, vehicle, health and accident cover as you move to Switzerland."),
  sections: sections(`
## Build a timeline around your dates
Note your arrival date, first day at work and when you receive your keys. Ask your employer when accident cover begins. Check whether compulsory health insurance applies and use the dedicated guide for enrolment.

## Check your home and vehicle arrangements
Ask what rental security the landlord accepts. Separate protection for your belongings from liability to others. If importing a vehicle, check the official requirements and arrange suitable cover before using it.

[ch.ch – moving to Switzerland](https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/moving-to-switzerland/)
`),
  form: {
    id: 'welcome-switzerland-advice',
    heading: "Prepare my insurance for the move",
    intro: [],
    title: "Prepare my insurance for the move",
    description: "Include the canton, approximate arrival date and the insurance you want to prepare. Leave out identity documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Can I apply for a residence permit here?
The authorities handle residence formalities. This consultation covers insurance preparation.
`),
  },
  closing: section("## Prepare my insurance for the move\nInclude the canton, approximate arrival date and the insurance you want to prepare. Leave out identity documents."),
  more: {
    h2: "Related guidance",
    links: [["Basic health insurance for newcomers", 'page:health-newcomers']],
  },
}

export default body
