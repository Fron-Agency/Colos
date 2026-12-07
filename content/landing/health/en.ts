import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: 'Swiss basic health insurance: compare premiums and get advice',
  intro: md(`
Compare premiums for compulsory Swiss health insurance on the same basis before enrolling or switching. Start with your municipality, age group, deductible and accident cover. Then consider how a different premium and deductible would affect your annual budget.
Use the [premium calculator](page:calculator) to check published figures, or ask COLOS for advice on basic coverage, switching and keeping supplementary insurance separate.
> Have my health insurance reviewed
~ A short contact request instead of a complicated questionnaire. The enquiry does not create an insurance contract.
`),
  sections: sections(`
## Health insurance premiums: what to compare
How much your own premium changes, however, depends among other things on where you live, your insurer, age, insurance model and deductible.
A comparison can therefore be worthwhile.
### Important: 30 November
If you want to switch basic insurance on 1 January, your cancellation must reach your current health insurer by **30 November** at the latest.
What counts is the date the insurer receives it, not the postmark.
Do not wait for an advice appointment before sending a necessary cancellation. Register with the new insurer in good time and clarify the applicable steps directly with the insurers. The individual steps are explained in our guide to [switching health insurance](page:switch-health).
> Discuss switching options

## Comparing basic insurance: what really matters?
The benefits of compulsory basic insurance are set by law in Switzerland.
This means that a cheaper health insurer does not simply offer fewer legally insured benefits.
There are, however, differences in premiums, models, procedures and service.
So check four points.
### 1. Place of residence and premium region
Your premium depends on your home address. An offer from another canton cannot be applied directly to your situation.
### 2. Insurance model
The standard model generally offers a free choice of doctor. With other models, you must first contact, for example, a family doctor's practice, a telemedicine service or a partner pharmacy.
### 3. Deductible
A higher deductible normally lowers the monthly premium. In return, you bear higher costs yourself at first when you are ill.
### 4. Accident cover
Anyone employed by one employer in Switzerland for at least eight hours a week is generally also insured against non-occupational accidents through the employer.
If the relevant conditions are met, accident cover can be excluded from basic insurance.

## CHF 300 or CHF 2,500 deductible: what does it mean for your budget?
A low premium looks attractive. You should still know how much you will pay yourself for doctor visits or a hospital stay.
For adults, the ordinary deductible is CHF 300. The highest deductible you can choose is CHF 2,500.
Once you reach the deductible, you also pay a 10% co-payment on most insured benefits, up to a maximum of CHF 700 per year.
With a CHF 2,500 deductible, your cost-sharing for the deductible and regular co-payment can therefore reach **CHF 3,200**. Any hospital contribution comes on top.
### When does a high deductible make sense?
It can be financially attractive if you expect only low healthcare costs and have sufficient reserves for unexpected bills.
### When should you calculate more carefully?
If you need regular treatment or would struggle with high out-of-pocket health costs, a lower deductible may be more suitable.
So it is not just about the premium, but about your total possible annual costs.
> Discuss the right deductible

Compare annual costs at different levels of healthcare use. In a hypothetical example, a premium difference of CHF 80 a month adds up to CHF 960 a year. For an adult with CHF 2,000 of eligible treatment subject to standard cost sharing, the amount paid for those treatments is CHF 470 with a CHF 300 deductible and CHF 2,000 with a CHF 2,500 deductible. The CHF 1,530 difference exceeds the assumed premium saving. The comparison excludes hospital contributions and uncovered costs.

## Compare basic insurance premiums on the same basis
For a useful comparison, start with the same premium year, municipality, age group, deductible and accident setting. Check the annual premium as well as the monthly figure, then review what each option would mean for the amount you could pay out of pocket. Compare each family member separately because their settings and premiums may differ.

When you are ready to check prices, use the [Swiss basic health insurance premium calculator](page:calculator). If you are unsure which options belong in the comparison, use the [care model guide](page:health-models) to check first-contact rules, provider networks and exceptions before choosing a model.

| Item | What to hold constant |
| Year and municipality | Use the same coverage period and the actual place of residence. |
| Deductible and model | Change one setting at a time when testing options. |
| Accident cover | Verify the employer’s insurance before requesting suspension. |
| Annual cost | Compare twelve premiums alongside estimated cost sharing. |

## Enrol after a birth or move to Switzerland
Basic insurance is individual, including for children. When the insurance obligation starts at birth or on establishing residence, you generally have three months to enrol. If you enrol within that period, cover and premiums apply from the date the obligation began. Check cross-border cases and possible exemptions with the competent authority. Keep the written confirmation and budget for premiums payable from the start date.
[FOPH — Requirement to obtain insurance for Swiss residents](https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland)

## Basic and supplementary insurance are two separate decisions
This is where mistakes are especially common.
### Basic insurance
It is compulsory for most people living in Switzerland.
Health insurers must accept people subject to compulsory insurance in their area of operation into basic insurance, regardless of age and state of health.
No health check is required to switch.
### Supplementary insurance
It is voluntary.
Depending on the product, additional benefits may be insured, for example certain dental treatments, hospital stays or alternative treatments.
The insurer may require a health assessment, impose reservations or refuse an application.
! Important: only cancel your existing supplementary insurance once the new insurer you want has confirmed your admission in writing.
You can switch basic insurance and keep your current supplementary insurance with a different provider.
[Federal Office of Public Health — Basic insurance benefits and tariffs](https://www.bag.admin.ch/en/health-insurance-benefits-and-tariffs)

## Health insurance quote or personal advice?
An online premium calculator is useful if you want to compare current figures.
On [Priminfo](https://www.priminfo.admin.ch/en/praemien) you will find the official premium comparison of the Federal Office of Public Health.
What a calculator cannot decide for you: which model fits your daily routine? How much financial risk can you take on? What happens to your supplementary insurance?
A personal conversation can help with this.
At COLOS you can ask your question even if you have not yet chosen a health insurer.
The consultation helps you decide which options to ask about. Your insurer confirms a specific offer and its terms.
Which insurers and products can be considered in your case and how brokerage is remunerated should be explained transparently during the consultation.
`),
  form: {
    id: 'health-insurance-request',
    heading: 'Request health insurance advice from COLOS',
    intro: [],
    title: 'Have your health insurance reviewed',
    description: 'How can we help? Choose your request and leave your contact details.',
    topicLabel: 'My request',
    topics: [
      'Switch health insurer',
      'Compare premiums',
      'Change deductible or model',
      'Review supplementary insurance',
      'Health insurance for family or children',
      'Other question',
    ],
    postcode: true,
    submit: 'Request health insurance advice',
    disclaimer: [
      'By submitting, you send your contact request to COLOS SA. You do not yet receive a binding quote and do not take out any insurance.',
      'Please do not enter diagnoses or other detailed health data here.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about health insurance in Switzerland',
    items: faq(`
### Which health insurer is cheapest?
That depends on where you live, your age, your deductible and your insurance model.
So there is no single cheapest health insurer for the whole of Switzerland. For a meaningful comparison, take your personal details into account.
### Can I still switch health insurer?
For a regular switch of basic insurance on 1 January, your cancellation must reach your current insurer by 30 November at the latest.
Register with a new health insurer at the same time. Check the requirements in good time.
### Can I switch health insurer despite an illness?
Yes. In compulsory basic insurance, a health insurer may not refuse you because of your state of health.
Different rules apply to supplementary insurance.
### Do I have to switch my supplementary insurance too?
No.
Basic and supplementary insurance can be held with different companies.
Cancelling your current basic insurance does not automatically cancel your supplementary insurance.
### Can a higher deductible really save money?
Yes, the premium is normally lower.
With high treatment costs, however, a higher deductible can lead to higher total spending. So always compare the annual premium and the possible cost-sharing together.
### Can I switch basic insurance in the middle of the year?
Only under certain conditions.
A regular switch on 1 July is in principle possible with the ordinary CHF 300 deductible and the standard model with free choice of doctor. The cancellation must arrive by 31 March.
With a higher deductible or a restricted model, this option generally does not apply.
### What happens if I miss the cancellation deadline?
Your basic insurance normally continues for the time being.
Under certain conditions you can adjust your insurance model. A regular change of insurer is then often only possible at the start of the following year.
### Is health insurance advice worthwhile for families?
Advice can help you look at the different needs and premiums of adults and children.
Deductibles, insurance models and any supplementary insurance should also be reviewed separately.
### Which settings should I keep the same when comparing prices?
Use the same premium year, municipality, age group, deductible and accident setting. Compare care access separately in the [care model guide](page:health-models).
### How do premium reductions work?
People with certain income and asset levels may be entitled to a cantonal premium reduction.
Conditions, application procedures and deadlines differ between cantons. The relevant cantonal office is responsible.
### Do I have to cancel existing supplementary insurance to save money?
No. Before cancelling, check the benefits, premiums, deadlines and possible disadvantages.
A new policy may require a health assessment. That is why written confirmation of admission from the new insurer is especially important.
### Is health insurance advice from COLOS non-binding?
Submitting the form is a non-binding contact request and not an insurance contract.
You can clarify which further services are offered and whether they involve costs before giving any mandate.
### Will I get a health insurance quote right after the form?
No. The form first sends your request.
A specific quote or personal comparison may require additional information.
`),
  },
  closing: section(`
## Your health insurance should fit your life – not just your budget
Perhaps your premium can be reduced. Perhaps another insurance model would suit you better. Perhaps your current solution already makes sense.
Find out which questions you should clarify before deciding.
> Request health insurance advice now
~ COLOS SA — insurance advice in Switzerland
`),
  more: {
    h2: 'More information',
    links: [
      ['Switching health insurance', 'page:switch-health'],
      ['Premium calculator', 'page:calculator'],
      ['All insurance services', 'page:services'],
      ['More questions? Contact COLOS', 'page:contact'],
      ['About COLOS', 'page:about'],
      ['Legal notice', 'page:legal'],
    ],
  },
}

export default body
