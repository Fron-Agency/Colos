import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of DE-09 « krankenkassenofferte ». Not published until reviewed.
// Time-sensitive: section on the 30 November 2026 deadline.
const body: LandingBody = {
  h1: 'Request a health insurance quote – what do you want to insure?',
  intro: md(`
Do you want to find a new health insurer, review your monthly premium or take out supplementary insurance?
Perhaps you have already received a quote and want to know whether the benefits match your needs.
With a **health insurance quote in Switzerland**, what matters is what you actually want to insure. Basic insurance and voluntary supplementary insurance work differently.
COLOS SA is your point of contact if you want to discuss insurance offers or make a personal enquiry.
> Request a health insurance quote
~ You send a contact request to COLOS. There is no automatic premium calculation and no insurance contract.
`),
  sections: sections(`
## Which quote do you need?
### I am looking for new basic insurance
You want to review your compulsory health insurance or switch to another health insurer.
The benefits of basic insurance are set by law. Premiums, however, vary by insurer, place of residence, deductible and insurance model.
You can compare the official premiums directly on [Priminfo](https://www.priminfo.admin.ch/en/praemien).
If you then have questions about your choice, you can contact COLOS.
> Discuss basic insurance
### I am interested in supplementary insurance
Perhaps you want additional benefits for dental treatment, certain hospital stays or other areas of health.
A precise comparison is especially important here.
Supplementary insurance policies can differ considerably in benefits, waiting periods, costs and exclusions.
In addition, admission is not guaranteed. An insurer may require a health assessment.
> Request supplementary insurance
### I already have a health insurance quote
You have received an offer but don’t understand all the conditions?
Perhaps you want to know whether a higher deductible makes sense, what restrictions an insurance model has or how two supplementary policies differ.
Describe your question in the form. COLOS can get in touch with you to clarify the next steps.
> Discuss an existing quote
`),
  form: {
    id: 'health-insurance-quote-request',
    heading: 'Request your health insurance quote from COLOS',
    intro: [],
    title: 'Which insurance would you like to review?',
    description: 'Choose your request and leave your contact details. COLOS can then contact you personally.',
    topicLabel: 'My request',
    topics: [
      'Basic insurance',
      'Supplementary insurance',
      'Review an existing quote',
      'Basic and supplementary insurance',
      'I am not sure yet',
    ],
    postcode: false,
    submit: 'Send my request',
    disclaimer: [
      'By submitting, you allow COLOS to contact you about your request. No existing insurance is cancelled, no new insurance is taken out and no automatic quote is created.',
      'Please do not enter diagnoses, medical documents or other sensitive health information here.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about health insurance quotes',
    items: faq(`
### How can I request a health insurance quote?
For compulsory basic insurance, you can compare the approved premiums directly and then register with a health insurer.
For supplementary insurance, you can request an offer from an insurer.
If you need help choosing or reviewing a quote, you can contact COLOS.
### Is a health insurance quote free?
You can compare the official basic insurance premiums free of charge on Priminfo.
For advice from an intermediary, the remuneration and any direct costs should be explained before you give a mandate.
### Which health insurer offers the cheapest quote for 2027?
That depends, among other things, on where you live, your age, your deductible and your insurance model.
An insurer can be cheap in one region and not in another.
So compare offers for your personal situation.
### Can I get a quote without a health check?
For compulsory basic insurance, you do not have to undergo a medical health check.
For supplementary insurance, however, health questions or other admission conditions may apply.
### Do I need a quote to switch health insurer?
No, a prior quote is not necessary to switch compulsory basic insurance.
You can register directly with the new insurer and cancel your current basic insurance on time.
### Can I request a quote for the whole family?
Yes. You can make an enquiry covering several family members.
Since age, insurance model and deductible affect premiums, the individual details should later be reviewed separately.
### Can I switch only my basic insurance?
Yes.
You can keep your current supplementary insurance and take out your compulsory basic insurance with another insurer.
### Why do two supplementary insurance quotes differ so much?
Supplementary policies can contain different benefits, cover limits, co-payments, exclusions and conditions.
So don’t compare on premium alone.
### Can COLOS review a quote I have already received?
You can send COLOS a contact request and describe what questions you have about your quote.
The team can clarify with you what kind of support is possible.
### Will I get a price immediately after the form?
No.
The form first sends your request to COLOS.
An individual quote may require further information. You can view the official basic insurance premiums directly on Priminfo at any time.
### Do I also have to take out new supplementary insurance with a new health insurer?
No.
Compulsory basic insurance and voluntary supplementary insurance are separate contracts.
They can be held with different insurance companies.
### Can a supplementary insurer refuse my application?
Yes.
Unlike basic insurance, there is no general obligation to accept applicants for voluntary supplementary insurance.
An insurer may refuse admission or offer it under certain conditions.
`),
  },
  after: sections(`
## Which details affect the health insurance premium?
For compulsory basic insurance, the following details are particularly relevant:
| Detail | Why it matters |
| Place of residence | Premiums differ by canton and premium region |
| Age | Different premium categories apply to children, young adults and adults |
| Deductible | A higher deductible normally leads to a lower premium |
| Insurance model | Family doctor, HMO and telemedicine models can be cheaper |
| Accident cover | It can be excluded under certain conditions |
### An everyday example
You live in Bern and have a CHF 300 deductible.
A person of the same age in Lausanne may pay a different amount for a comparable model.
Even two people living in the same place may receive different premiums if they choose different deductibles or insurance models.
That is why a general statement such as “This insurer costs CHF 250” is not reliable without further details.
! Important: basic insurance premiums are approved by the Federal Office of Public Health. You do not have to give your personal contact details to an insurance broker first to calculate them.
If you would like help choosing, our contact request is designed for that.

## Basic or supplementary insurance: the difference for your quote
For basic insurance, you can register with any health insurer that offers compulsory health insurance where you live.
The insurer must accept you regardless of your state of health.
You do not need to obtain a quote first in order to register.
For voluntary supplementary insurance, the situation is different.
Here insurers can set their own benefits, admission conditions and premiums.
Before deciding, you should therefore check in particular:
### Which benefits are paid?
For example certain outpatient treatments, additional hospital benefits or other agreed benefits.
### Which exclusions apply?
Not every supplementary policy covers every treatment or every existing health need.
### How high are the costs?
Consider not only the monthly premium but also possible co-payments, benefit limits and conditions.
### How long does the contract run?
Check the contract term and the options for later cancellation.
Do not choose supplementary insurance on the basis of its name or an advertising claim alone.

## Already insured? Check these three things
If you already have health insurance, you don’t automatically need to take out everything again.
### 1. Do you have the right deductible?
A high deductible can lower your monthly costs.
But if you unexpectedly need medical care, you initially pay more yourself.
A low deductible can make sense if your healthcare costs are higher.
### 2. Does your insurance model suit you?
With a family doctor model, you normally have to contact your agreed family doctor’s practice first.
With a telemedicine model, an initial telephone or digital consultation is often required.
If you do not follow these rules, there may be disadvantages depending on the contract.
Check whether the model fits the kind of medical care you prefer.
### 3. Do you already have suitable supplementary cover?
Before applying for new supplementary insurance, check your existing benefits.
Certain benefits may already be insured.
Existing cover that would no longer be available with a new policy can also be valuable.
Would you like to discuss your situation in general? Our page on [health insurance advice](page:health) explains deductibles, models and supplementary insurance in detail.
> Have my current health insurance reviewed

## How does your enquiry with COLOS work?
### You make an enquiry.
You choose whether you want to discuss basic insurance, supplementary insurance or a quote you have already received.
### COLOS clarifies your request.
A team member can contact you and ask which information is needed for your request.
### You discuss possible next steps.
This may include understanding an existing quote better or clarifying which insurance solutions are worth considering.
Which insurers and products COLOS can consider in your case should be explained transparently.
A specific quote depends on the type of insurance and the information required.
You decide for yourself whether you want to take further steps.

## Health insurance quote for 2027: remember the deadlines
If you want to switch basic insurance on 1 January 2027, your cancellation must reach your current health insurer **by 30 November 2026 at the latest**.
The date of receipt by the insurer is what counts.
Register with your chosen new health insurer at the same time. You will find a step-by-step guide in our article [Switching health insurance](page:switch-health).
You don’t need to wait for advice or a quote to prepare the necessary steps for switching basic insurance.
For supplementary insurance, the contractual notice periods apply.
**Only cancel existing supplementary insurance once you have checked the consequences and received written confirmation of admission for the new cover you want.**
This information applies to the upcoming switch on 1 January 2027. For later insurance years, check the current dates.
`),
  closing: section(`
## Do you have questions about a health insurance quote?
Perhaps you mainly want to review your monthly premium. Perhaps you are looking for supplementary insurance or already have an offer you would like to understand better.
You don’t have to make a decision yet.
Briefly describe your request to COLOS. This makes it possible to clarify which support is right for you.
> Request a health insurance quote now
~ Personal contact request. No automatic premium calculation, no guaranteed savings and no insurance contract.
`),
  more: {
    h2: 'More information',
    links: [
      ['Health insurance advice in Switzerland', 'page:health'],
      ['Switching health insurance for 2027', 'page:switch-health'],
      ['All insurance services', 'page:services'],
      ['Contact COLOS', 'page:contact'],
      ['About COLOS', 'page:about'],
      ['Legal information', 'page:legal'],
    ],
  },
}

export default body
