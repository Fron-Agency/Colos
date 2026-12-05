import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Business property and interruption insurance",
  intro: md("Review cover for stock, equipment and losses during an interruption to operations."),
  sections: sections(`
## Value property by location
List equipment and stock for each site. Flag seasonal stock, goods belonging to others and critical machinery. Ask how property is valued and whether leased or off-site items are included.

## Estimate the time to restart
After an insured fire, replacing machinery and securing premises can take longer than the repair itself. Ask what events trigger interruption cover, what extra costs can qualify and how long benefits can continue.

## Map property and locations
List operating addresses and any separate storage sites. At each site, distinguish stock, machinery, fixtures, tenant improvements and property entrusted to you. Record who owns each item. In a rented workshop, the landlord may insure the building while the tenant needs cover for its own fit-out. Ask where the contract draws the boundary and who would pay for reinstatement after damage.

Estimate what replacement would actually cost, including delivery and installation where relevant. An old purchase price can be a poor guide to today’s replacement cost. Record seasonal peaks and items temporarily held elsewhere. Ask whether the policy uses replacement value, current value or another basis for each category. Check how to declare a large purchase and update the insured amount.

## Compare cover using the same incidents
| Scenario | Question for the insurer |
| A fire or escape of water in a workshop | Which stock, equipment, clearance and reinstatement costs could qualify? |
| A critical machine breaks down | Would an internal fault or electrical damage require separate engineering cover? |
| Stock held off-site or belonging to a customer | Which third-party goods and declared locations count? |
| Operations stop after physical damage | Which event triggers payments and which losses enter the calculation? |

Start with the cantonal rules and existing cover for the address and type of property. Ask how the private policy complements it. Wear, an internal defect, theft without forced entry and closure by an authority may have different terms. Compare deductibles, exclusions and sublimits for each incident. See [building insurance](page:building) for the fixed structure and [cyber insurance](page:cyber-insurance) for digital dependencies.

## Estimate restart time and cash needs
Allow time to secure the site, obtain permissions, replace equipment, test it and start fulfilling orders again. Ask what the insurer counts as the return to normal if production restarts before sales recover. Compare the maximum indemnity period, waiting period and calculation method using the same assumptions.

Illustrative example: after a fire, a workshop estimates eight weeks before restarting. Continuing costs of CHF 15,000 per month put about CHF 30,000 on its two-month cash forecast. Review repair costs, lost margin and a temporary rental separately. The CHF 30,000 is a planning figure. The insured amount depends on the event, contractual terms and evidence.

## Prepare for the consultation
Bring the site list, approximate values of key items and a credible restart estimate. Identify the operations most exposed to downtime, hard-to-replace suppliers and possible temporary arrangements. Ask how to report damage and what records to keep. Share confidential inventories only through the channel agreed with your contact.
> Request a business protection review

[Zurich – insurance wording (French)](https://www.zurich.ch/fr/clientele-entreprises/choses-cyber/assurance-choses/assurance-choses-modulaire)
`),
  form: {
    id: 'business-property-advice',
    product: 'property',
    heading: "Request a business protection review",
    intro: [],
    title: "Request a business protection review",
    description: "Include the premises, critical stock and equipment, and a realistic time to restart.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does the policy reimburse turnover?
The policy defines the calculation. Ask how it treats saved expenses and costs incurred to keep operating.

### What should I do after buying new equipment?
Update the inventory with the location, value and commissioning date. Ask for written confirmation of the valuation basis and when the new item enters cover.

### Are authority closures or supplier interruptions covered?
Ask whether the policy has an extension for that specific scenario. Check the trigger, affected premises and any sublimits.
`),
  },
  closing: section("## Request a business protection review\nInclude the premises, critical stock and equipment, and a realistic time to restart."),
  more: {
    h2: "Related guidance",
    links: [["Building insurance", 'page:building']],
  },
}

export default body
