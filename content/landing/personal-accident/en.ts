import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Personal accident insurance in Switzerland",
  intro: md("Check your cover for accidents at work and during leisure time before changing your basic health insurance."),
  sections: sections(`
## Check cover for leisure accidents
If you work at least eight hours per week for the same employer, that employer’s accident policy also covers non-occupational accidents. Below that threshold, your direct commute generally counts as an occupational accident. Check your leisure accident cover with your basic health insurer.

## Prepare for a job change
Before changing jobs or reducing your hours, ask when your current cover ends and check when the next policy starts. If you suspended the accident component of your basic health insurance, contact your insurer to reinstate it if needed.

[FOPH – compulsory accident insurance (French)](https://www.bag.admin.ch/fr/assurance-accidents-qui-est-assure-a-titre-obligatoire)
`),
  form: {
    id: 'personal-accident-advice',
    product: 'accident',
    heading: "Review my accident cover",
    intro: [],
    title: "Review my accident cover",
    description: "Describe your employment status and weekly hours for each employer. Leave out medical information.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Can I suspend accident cover in basic health insurance?
If you have full statutory accident cover through your employer, apply to your health insurer for suspension. Ask for written confirmation of the effective date.
`),
  },
  closing: section("## Review my accident cover\nDescribe your employment status and weekly hours for each employer. Leave out medical information."),
  more: {
    h2: "Personal accident insurance",
    links: [["Basic health insurance", 'page:health']],
  },
}

export default body
