import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: 'Compare legal protection insurance: which disputes do you want to cover?',
  intro: md(`
A dispute with your landlord. Problems after being dismissed. Trouble with an online shop. Or a legal dispute after a road accident.
Sometimes a conversation is enough to find a solution. Sometimes you need legal support – and that can be expensive.
Legal protection insurance can cover legal advice and certain legal costs for insured disputes.
But **not every legal protection policy protects you in the same situations**.
If you want to compare legal protection insurance in Switzerland, COLOS SA helps you understand the key differences and discuss suitable insurance options.
> Request legal protection insurance
~ Send a contact request. A COLOS adviser can then get in touch with you. You do not take out any insurance.
`),
  sections: sections(`
## In which situations do you want legal protection?
First consider which conflicts could arise in your everyday life.
### Problems with your landlord
You receive an unexpected claim, disagree about service charges or want to clarify a tenancy law question.
Depending on the contract, private legal protection can help with insured disputes arising from your tenancy.
### Trouble at work
You have questions about a dismissal, unpaid wages or other employment law claims.
Employment law protection is included in various private legal protection products. However, the scope, conditions and any limits differ.
### Dispute after a road accident
After an accident, you disagree on who was at fault or on the compensation.
Traffic legal protection can be relevant here.
### Problems with an online purchase
You paid for a product that was never delivered, or there is a dispute over a purchase contract.
Depending on the policy, private legal protection can help with certain consumer and contract disputes.
### Conflicts with an insurer
Your insurer refuses a benefit and you want to know what options you have.
Some legal protection products cover certain disputes with insurers. Which claims are included must be checked individually.
**Which of these situations would you like to cover?**
> Discuss my legal protection needs

## Private or traffic legal protection: what is the difference?
In Switzerland, legal protection insurance is often offered by area of life.
| Insurance | Possible areas of application |
| Private legal protection | Housing, work, consumer contracts, certain insurance disputes |
| Traffic legal protection | Road accidents, certain vehicle disputes and traffic proceedings |
| Combined legal protection | Combination of private and traffic legal protection |
| Dispute arising from self-employment | Review separate business legal protection and check the insured capacity. |
### Private legal protection
Private legal protection covers legal questions in your private life.
These can include, for example, conflicts with your employer, landlord or contractual partners.
Which areas of law are actually insured is set out in the policy conditions.
### Traffic legal protection
Traffic legal protection covers certain legal disputes relating to road traffic.
It can be relevant, for example, in insured disputes after an accident or certain disputes relating to a vehicle.
It does not replace motor vehicle liability insurance.
You will find more information on our [car insurance](page:car) page.
### Combined legal protection
If you want to cover both private and traffic-related risks, a combination can make sense.
However, check whether the insured areas of law match your actual needs.
> Have private and traffic legal protection compared

## How much does legal protection insurance cost in Switzerland?
The annual premium depends on which risks you want to insure.
Important factors are:
- Private, traffic or combined legal protection
- Insurance for an individual or a household
- Insured areas of law
- Amount of the sum insured
- Deductible and other cost-sharing
- Additional benefits and contract conditions
A cheap rate is not automatically the better choice.
A policy may, for example, provide a high general sum insured but much lower limits for certain areas of law.
That is why you should not compare on the annual premium alone.
### Six points to check
**1. Insured areas of law:** are tenancy, employment, consumer and traffic law included?
**2. Sum insured:** up to what amount does the insurer cover costs? Are there special limits for individual cases?
**3. Waiting periods:** from when is a particular area of law covered?
**4. Deductible:** do you have to pay part of the costs yourself in a legal case?
**5. Choice of lawyer:** under what conditions can you choose your own lawyer?
**6. Territorial scope:** does the cover apply only in Switzerland or also for certain disputes abroad?
You don't have to compare these conditions on your own.
> Request a legal protection quote

## When does legal protection insurance not pay?
This is one of the most important questions before you sign up.
Legal protection insurance does not automatically cover every conflict or court case.
### Pre-existing disputes
A newly taken-out policy generally does not protect retroactively against disputes whose decisive cause arose before cover began.
If you already have a specific legal dispute today, do not assume that a new policy will cover its costs.
### Waiting periods
Waiting periods apply to some areas of law. Their length can vary depending on the provider and the insured risk.
Even if a product offers certain benefits without a waiting period, that does not mean pre-existing disputes are automatically covered.
### Family and inheritance law
Divorces, inheritance disputes and certain family law conflicts are often excluded or only partly covered.
Some products provide limited advisory services in these areas.
### Fines and intentional offences
Fines and penalties are generally not covered by legal protection insurance.
Further restrictions regularly apply to intentional criminal acts.
### Disputes outside the agreed cover
A private legal protection contract does not automatically cover business disputes, and traffic legal protection does not replace general legal insurance for all of everyday life.
! Important: the specific policy conditions determine whether benefits are payable.

## Do you need legal protection for yourself or the whole family?
Individual and household insurance can cover different groups of people.
With family or household cover, check carefully:
- Is your partner co-insured?
- Are children included?
- Are there age or residence conditions?
- Are other people in the same household insured?
- Which areas apply to all co-insured persons?
Not every family plan works the same way.
If you already have other insurance, it is also worth checking whether certain legal advice services are already included.
For example, memberships or other contracts may include limited advice services.
Additional legal protection insurance should complement these existing benefits sensibly.

## Switching your existing legal protection insurance?
Perhaps your premium has gone up. Perhaps you now need traffic legal protection or want to insure the whole family.
Then it can make sense to review your contract.
Before you switch, clarify three things.
### What is insured under your current policy?
Compare your existing benefits with the offers that are relevant for you.
### Which notice period applies?
Check the contract term and the next possible cancellation date.
### Will there be a gap in cover?
When switching, waiting periods and rules on previous insurance can be important.
A seamless switch can offer advantages under certain contract conditions. This must be checked for the specific offer.
**Do not cancel your existing insurance before you understand the conditions of the new cover.**
> Have my existing legal protection reviewed

## Report a dispute and check how to appoint a lawyer
For a tenancy dispute, keep the lease, notices, delivery dates and correspondence. The Swiss government portal [ch.ch explains tenancy conciliation](https://www.ch.ch/fr/logement/location-d-un-logement/bruit--defauts-du-logement--loyer/) in French. A request for cover does not automatically stop a procedural deadline. If a deadline is close, seek qualified advice promptly.
[Article 167 of the Swiss Insurance Supervision Ordinance](https://www.fedlex.admin.ch/eli/cc/2005/735/en#art_167) provides for a choice of qualified representative where one is required for judicial or administrative proceedings or a conflict of interest arises. Before appointing them, confirm the mandate and fees the policy will pay. For damages claimed against you, check [private liability insurance](page:liability). For your business contracts as a self-employed person, check [commercial legal protection](page:business-legal).
`),
  form: {
    id: 'legal-protection-request',
    heading: 'Request legal protection insurance from COLOS',
    intro: [
      'Would you like to review a new legal protection policy or compare your existing contract?',
      'You don’t need to choose an insurance company first.',
      'Simply describe which areas you want to cover.',
    ],
    title: 'Request legal protection insurance',
    description: 'Tell us about your request. COLOS can contact you to discuss the next steps.',
    topicLabel: 'Legal protection required',
    topics: [
      'Private legal protection',
      'Traffic legal protection',
      'Private and traffic legal protection',
      'Compare my current insurance',
      'I am not sure yet',
    ],
    postcode: true,
    submit: 'Send my legal protection enquiry',
    disclaimer: [
      'By submitting, you send a contact request to COLOS SA. No insurance contract is created and there is no automatic commitment to cover legal costs.',
      'Please do not send confidential documents about ongoing legal proceedings through this first form.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about legal protection insurance',
    items: faq(`
### Which is the best legal protection insurance in Switzerland?
That depends on which areas of law you want to cover.
A good policy should cover the disputes that matter to you and contain clear conditions on costs, waiting periods and exclusions.
So don't compare on price alone.
### Is legal protection insurance compulsory?
No. In Switzerland, there is generally no obligation for private individuals to take out private legal protection insurance.
You decide for yourself whether, and for which risks, you need such protection.
### Is legal protection worth it for tenants?
It can make sense if you want to protect yourself against certain tenancy disputes.
Check whether tenancy law is included and which waiting periods or benefit limits apply.
### Does legal protection help if my employer dismisses me?
Depending on the policy, employment law protection can help with certain disputes relating to a dismissal.
The contract conditions and the time at which the legally decisive cause arose are what count.
### Does legal protection cover a dispute with my health insurer?
Some legal protection products cover certain disputes with health or other insurers.
However, the scope of cover can differ depending on the type of insurance and dispute.
### Can I choose my own lawyer?
You can choose your own lawyer under certain conditions.
However, many policies set conditions for selecting and instructing a lawyer.
So clarify in advance whether the insurer must approve the mandate.
### Is there legal protection without a waiting period?
Yes, certain products or areas of law can be offered without a general waiting period.
However, this does not mean that pre-existing disputes are insured. Always check the time-related cover conditions.
### Does legal protection pay for a dispute that has already started?
As a rule, no, if the decisive cause of the conflict arose before cover began.
Insurance taken out afterwards normally cannot cover an existing dispute retroactively.
### Is legal protection cheaper for families?
A household plan can be cheaper than several individual policies.
Whether it is worthwhile depends on the number of insured persons, the benefits and the respective premiums.
### Are court and lawyer's fees covered?
For an insured legal case, legal advice, lawyer's fees and certain procedural costs may be covered.
Which costs are covered and up to what amount depends on the contract.
### Is traffic legal protection useful without a car?
It can be, for example if you regularly take part in road traffic.
Whether and in what role you are insured depends on the product.
### Does legal protection cover disputes abroad?
Some contracts also offer protection for certain legal cases abroad.
However, the territorial scope, insured areas of law and sums insured may be restricted.
### Can I have my existing legal protection insurance reviewed?
You can contact COLOS to discuss questions about your current contract and possible alternatives.
Mention in the form whether you have private, traffic or combined legal protection.
`),
  },
  closing: section(`
## Would you like better legal protection?
You don't need to know every insurance detail before you send an enquiry.
Perhaps you want to review your existing legal protection. Perhaps you are looking for protection for your family or everyday life for the first time.
Tell us what matters to you.
> Request legal protection insurance now
~ A quick first step. No automatic quote and no insurance contract.
`),
  more: {
    h2: 'More information from COLOS',
    links: [
      ['All insurance services', 'page:services'],
      ['Contact COLOS', 'page:contact'],
      ['Privacy policy', 'page:privacy'],
    ],
  },
}

export default body
