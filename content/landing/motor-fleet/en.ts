import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Motor fleet insurance for Swiss businesses",
  intro: md("Prepare cover for company vehicles based on vehicle types, business use and replacement needs."),
  sections: sections(`
## Build a fleet inventory
List cars, vans, trucks and trailers with their actual use. Flag leased vehicles, journeys abroad and permitted personal use. Compare liability, own-damage cover and assistance by vehicle group.

## Plan for changes and claims
Ask how to add and remove vehicles, when changes take effect and who can report them. For a van that is essential to operations, check replacement times and vehicle class. Ask for written details of deductibles and cover for a collision between two vehicles in your fleet.

[AXA fleet policy wording](https://www.axa.ch/servlets/external/docstoredocument?accesscode=ajnxj)
`),
  form: {
    id: 'motor-fleet-advice',
    product: 'fleet',
    heading: "Request fleet insurance advice",
    intro: [],
    title: "Request fleet insurance advice",
    description: "Include vehicle counts and types, business use and any leasing. Leave out driving licences and driver details.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Is vehicle count enough to get a quote?
Vehicle types, business activity, use and claims history also matter. Each insurer sets its own criteria.
`),
  },
  closing: section("## Request fleet insurance advice\nInclude vehicle counts and types, business use and any leasing. Leave out driving licences and driver details."),
  more: {
    h2: "Car insurance",
    links: [["Car insurance", 'page:car']],
  },
}

export default body
