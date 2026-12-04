import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Motorcycle insurance in Switzerland: liability and casco",
  intro: md("Whether you commute on a scooter or only ride your motorcycle in summer, compare cover around your actual use and equipment. The premium alone tells you little about what happens after a fall, theft or a period off the road."),
  sections: sections(`
## Separate third-party liability from cover for your bike
A motorcycle or scooter that requires registration needs the corresponding liability insurance. Liability addresses damage to third parties. For your own bike, check partial casco for insured events such as theft or hail and collision cover for insured falls or impacts. Compare excesses and how the insurer values the bike after a loss.

## Declare use and check equipment
Tell the insurer whether you commute, ride for leisure or use the bike for work. Declare modifications and check any track-use exclusions. Ask whether fitted accessories, luggage, protective clothing and helmets are covered and which limits apply. Check rider and passenger injury protection separately.

## Plan for winter storage and riding abroad
If you surrender your plates, ask in writing whether theft cover continues in your garage and how cover resumes. For trips abroad, check covered territories, towing and vehicle repatriation. Prepare the model, first registration, accessory value and parking arrangements for your enquiry.

[Motorcycle cover – example terms from an insurer](https://www.axa.ch/en/private-customers/offers/vehicle-travel/motorcycle-insurance.html)
`),
  form: {
    id: 'motorcycle-advice',
    heading: "Request motorcycle insurance advice",
    intro: [],
    title: "Request motorcycle insurance advice",
    description: "Tell us the motorcycle model and planned use.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send enquiry",
    disclaimer: ["This enquiry does not create a policy.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does liability cover damage to my motorcycle?
Liability concerns third parties. Check separate cover for theft, collision and other damage to your own bike.

### Is my helmet covered by casco?
It depends on the wording. Ask separately about helmets, protective clothing and removable equipment.

### Can I surrender the plates over winter?
Check your canton’s procedure and ask your insurer to confirm which cover remains while the motorcycle is off the road.
`),
  },
  closing: section("## Request motorcycle insurance advice\nTell us the motorcycle model and planned use."),
  more: {
    h2: "Related information",
    links: [["Car insurance", 'page:car']],
  },
}

export default body
