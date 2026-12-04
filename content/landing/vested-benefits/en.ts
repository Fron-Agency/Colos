import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Vested pension benefits in Switzerland",
  intro: md("Prepare to transfer or preserve known occupational pension assets when changing jobs or taking a career break."),
  sections: sections(`
## When you join a new pension fund
Ask your new employer for its pension fund’s official transfer details and provide them to your previous fund. Keep the exit statement and check with the new fund that the transferred amount appears on your pension certificate.

## When you have no new pension fund yet
Ask your previous fund about permitted ways to maintain the assets, such as a vested benefits account or policy. Compare fees and transfer conditions. Keep the receiving institution’s confirmation.

[FSIO – changing jobs (French)](https://faq.bsv.admin.ch/en/node/456)
`),
  form: {
    id: 'vested-benefits-advice',
    product: 'vestedBenefits',
    heading: "Request vested benefits advice",
    intro: [],
    title: "Request vested benefits advice",
    description: "Say whether you are changing jobs or taking a career break. Leave out your social security number and pension statements.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["An enquiry does not enter into a contract.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does a transfer pay me cash?
A transfer keeps the funds in the pension system. Cash payments are subject to separate rules. Ask the competent institution to confirm what applies to you.
`),
  },
  closing: section("## Request vested benefits advice\nSay whether you are changing jobs or taking a career break. Leave out your social security number and pension statements."),
  more: {
    h2: "Life insurance",
    links: [["Life insurance", 'page:life']],
  },
}

export default body
