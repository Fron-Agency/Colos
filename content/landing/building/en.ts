import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Building insurance in Switzerland: structure and rebuilding costs",
  intro: md("Start with the canton where the property is located and the fixed parts you need to protect. Building cover, movable household belongings and property-owner liability address different risks."),
  sections: sections(`
## Identify the cover already in place
Ask the cantonal insurer or your provider what applies to the property address. In Vaud, ECA covers fire and natural hazards under its cantonal framework. Check the rules separately elsewhere. Do not assume that pipe leaks or damage to outdoor installations are automatically covered.

## Separate rebuilding costs from purchase price
Rebuilding value concerns the cost of restoring the structure. It differs from a purchase price that may include the value of the land. Check which fixed components the valuation includes and how it is updated. Tell the insurer about an extension, major renovation or new solar installation and ask whether a fresh valuation is needed.

## Check gaps in your cover
Compare pipe leaks, water ingress and natural events separately. Ask which outbuildings and technical installations are included, under what excess and on what valuation basis. For a condominium, obtain the building policy and check your individual improvements before buying extra cover.

## Prepare your enquiry
Gather the canton, building type, use, current insured value, major renovations and existing cover. Use those details to identify the limits and exclusions worth checking first. Keep confidential records out of the initial form.

[ECA Vaud – building insurance (in French)](https://www.eca-vaud.ch/assurances/assurance-batiment/)
`),
  form: {
    id: 'building-advice',
    product: 'building',
    heading: "Request building insurance advice",
    intro: [],
    title: "Request building insurance advice",
    description: "Include the canton, property type and building components to insure.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Are belongings insured with the building?
Check movable belongings under household contents insurance. Ask the provider how it treats fixtures.

### Can I insure the property for its purchase price?
Ask for a rebuilding estimate under the rules that apply to your building.

### What should I do after a renovation?
Report the work and ask whether the insured value and list of installations should be updated.
`),
  },
  closing: section("## Request building insurance advice\nInclude the canton, property type and building components to insure."),
  more: {
    h2: "Related guidance",
    links: [["Household contents insurance", 'page:household']],
  },
}

export default body
