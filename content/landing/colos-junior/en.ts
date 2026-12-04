import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "COLOS Junior: insurance review for children",
  intro: md("Review your child’s cover after birth and prepare for future expenses."),
  sections: sections(`
## Review cover as your child grows
Gather the policies for each child. List concerns such as dental care, sport or travel. For each item check whether benefits already exist, what conditions apply and what limits you have.

## Review protection and savings separately
Insuring a risk and saving for education are two different decisions. Set a realistic time horizon and amount for savings. Ask about admissions, exclusions and paperwork for insurance. The consultation helps establish your priorities before discussing options.

[FOPH – supplementary insurance (French)](https://www.bag.admin.ch/fr/assurance-maladie-assurances-complementaires)
`),
  form: {
    id: 'colos-junior-advice',
    product: 'junior',
    heading: "Request an insurance review for my child",
    intro: [],
    title: "Request an insurance review for my child",
    description: "Include an age range and the cover you want to discuss. Leave out minors’ names and medical records.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do I need to share my child’s name?
An age range and your questions are enough for an initial conversation. Share any necessary details only through the appropriate channel.
`),
  },
  closing: section("## Request an insurance review for my child\nInclude an age range and the cover you want to discuss. Leave out minors’ names and medical records."),
  more: {
    h2: "Related guidance",
    links: [["Family health insurance", 'page:health-family']],
  },
}

export default body
