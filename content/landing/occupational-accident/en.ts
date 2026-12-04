import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Occupational accident insurance for Swiss employers",
  intro: md("Prepare statutory accident cover when you hire staff. Identify which employees must be covered, their working hours with your company and which insurer is responsible."),
  sections: sections(`
## Separate occupational and non-occupational accidents
Employees working in Switzerland are insured against occupational accidents and diseases. Employees working at least eight hours a week for the same employer also have non-occupational accident cover. Below that threshold, accidents on the direct commute generally count as occupational. Hours with different employers are not added for this threshold.

## Compare two work schedules
Suppose one employee works six hours a week for your business and another ten. Both need occupational accident cover. Your business also provides non-occupational accident cover for the second employee. Ask the insurer how to assess staff whose hours vary.

## Confirm the insurer and prepare your details
Check whether your activity falls under Suva or another authorised insurer. Prepare the business activity, work locations, employment start date, headcount and expected weekly hours. Ask the insurer to confirm arrangements for posted staff and unusual employment statuses. Do not send medical files or identifiable payroll data in this form.

## Track changes after employment starts
Assign responsibility for updating hours and payroll, notifying the insurer of accidents and informing employees when cover changes. Request written confirmation that separates statutory cover from any optional top-up.

[ch.ch – accident cover at work](https://www.ch.ch/en/work/illness--accident--disability/absences-from-work-due-to-illness-or-accident/)
`),
  form: {
    id: 'employer-accident-advice',
    product: 'laa',
    heading: "Request employer accident insurance advice",
    intro: [],
    title: "Request employer accident insurance advice",
    description: "Tell us the business activity and expected start date.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send enquiry",
    disclaimer: ["This enquiry does not create a policy.", "[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do the eight hours have to be with the same employer?
Yes. The threshold for non-occupational accident cover is assessed with the same employer.

### Can a business always choose its insurer?
That depends in part on its activity. Check whether Suva is the competent insurer.

### Does an enquiry create cover?
No. Ask the insurer to confirm the effective date and who is covered.
`),
  },
  closing: section("## Request employer accident insurance advice\nTell us the business activity and expected start date."),
  more: {
    h2: "Related information",
    links: [["All insurance options", 'page:services']],
  },
}

export default body
