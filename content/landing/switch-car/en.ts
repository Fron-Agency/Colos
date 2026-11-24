import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// DRAFT TRANSLATION (en-CH) of DE-10 « autoversicherung wechseln ». Not published until reviewed.
const body: LandingBody = {
  h1: 'Switching car insurance: when is it possible and what do you need to do?',
  intro: md(`
Are you paying more for your car insurance than before? Have you found another offer? Or are you driving a new car and want to choose your cover again?
Switching car insurance can be worthwhile. But first you should know whether and when you are allowed to cancel your current contract.
**The most important question is not: which insurance is cheapest? It is: when can you switch without running into problems with your existing contract?**
COLOS SA helps you clarify your situation and discuss possible insurance alternatives.
> Have a car insurance switch reviewed
~ You send a contact request. Your current insurance is not cancelled as a result.
`),
  sections: sections(`
## Can I switch my car insurance now?
That depends on why you want to switch.
| Your situation | Is switching possible? |
| Your contract expires soon | Yes, if you cancel on time and in line with the contract |
| Your premium is increasing | Under certain conditions, with a special right of cancellation |
| You are buying a different car | You can usually choose new insurance |
| Your insurer has settled a claim | An extraordinary right of cancellation may exist |
| You find a cheaper offer | That alone does not allow you to cancel a running contract immediately |
Always check your specific policy and the general terms and conditions of insurance.
### You don’t know your notice period?
Look at your current insurance policy for the contract end date and the cancellation rules.
If you are unsure, you can contact COLOS and describe your request.
> Clarify my switching options

## When can I cancel my car insurance in the ordinary way?
Many Swiss car insurance policies can be cancelled with three months’ notice to the agreed end of the contract.
Some providers also allow shorter notice periods or annual cancellation.
Since the revision of the Insurance Contract Act, there is in principle an ordinary right of cancellation at the latest at the end of the third insurance year and annually thereafter.
### Example: your contract ends on 31 December
If the notice period is three months, your cancellation must reach the insurer by 30 September at the latest.
If the notice period is shorter, the date set in the contract applies.
**Important:** what normally counts is that the cancellation arrives on time, not the date on which you send the letter.
So don’t rely on a cancellation sent on the last day arriving in time.

## Switching car insurance during a running contract
You don’t have to wait for the normal end of the contract in every situation.
### 1. After a premium increase
Your insurer informs you that the premium for the coming insurance year is rising.
Depending on the type of adjustment and your contract conditions, a special right of cancellation may exist.
Check the insurer’s letter. The applicable deadlines and conditions should be shown there.
Not every change in the amount invoiced automatically gives rise to an extraordinary right of cancellation.
### 2. When changing vehicle
You sell your current car and buy another vehicle.
This is a good time to look at new insurance offers.
You can adapt the cover to the new car or choose a different insurer.
The existing insurance can end when the vehicle is deregistered or replaced. Have the specific process confirmed.
### 3. After a claim
If an insured claim has been settled, an extraordinary right of cancellation may exist.
For policyholders, a period of 14 days generally applies from the time they learn of the insurer’s payment or benefit.
Check exactly when the period starts and the contract conditions.
### 4. When deregistering the vehicle
You sell your car and are not buying a new one for now.
If the vehicle is deregistered and the number plates are returned or deposited, this affects your insurance.
Inform your insurer and clarify whether and from when the contract ends or is suspended.
> Discuss switching or cancelling

## Switching car insurance in five steps
### Step 1 — Review your current policy
Note your insurer, contract term, notice period and current cover.
Pay particular attention to your liability and comprehensive cover and to the deductible.
### Step 2 — Look at comparable offers
New car insurance shouldn’t just cost less.
It should also include the benefits you need.
So compare offers with the same or similar cover wherever possible.
### Step 3 — Set the switching date
Clarify from when you can leave your current insurance and when the new cover should start.
These two dates must be aligned.
### Step 4 — Cancel on time
Once the possible cancellation date and the new insurance solution are clear, submit your cancellation within the deadline.
Keep proof of delivery and ask for written confirmation of the cancellation.
### Step 5 — Arrange proof of insurance
When you switch motor vehicle liability insurance, the new insurer must send electronic proof of insurance to the responsible road traffic office.
The vehicle registration document must also be updated.
Check the requirements of your canton of residence and complete the necessary steps in good time.

## Car insurance cancellation letter — free template
Do you want to cancel your car insurance in the ordinary way?
Only use this template after checking the possible cancellation date.
\`\`\`
[First name and surname]
[Street and number]
[Postcode and town]

[Name of insurance company]
[Address of insurance company]

[Place, date]

Subject: Cancellation of my motor vehicle insurance – policy number [number]

Dear Sir or Madam

I hereby cancel my motor vehicle insurance, policy number [number], for the vehicle with number plate [registration], in the ordinary way and within the notice period, effective [verified contract end date].

Please confirm in writing that you have received this cancellation and the date on which the contract ends.

Thank you for processing my request.

Kind regards

[First name and surname]
[Signature]
\`\`\`
For an extraordinary cancellation due to a premium increase or a claim, the specific reason for cancellation and the correct deadline must be taken into account.
A general cancellation letter does not replace this check.

## Do you really save money by switching?
It is possible, but not guaranteed.
A lower annual premium can be a genuine saving. But it can also be the result of important benefits being missing.
Before you decide, check these differences in particular.
**Deductible:** do you have to pay more out of your own pocket in the event of a claim?
**Partial or fully comprehensive cover:** is damage to your own vehicle insured to a comparable extent?
**Parking damage:** which damage caused by unknown third parties is included?
**Gross negligence protection:** is such protection included, and which exceptions apply?
**Breakdown assistance:** is assistance included or do you pay for it separately?
**Compensation for a total loss:** how is the vehicle’s value calculated in the event of a claim?
A saving of, say, CHF 150 a year makes little sense if you lose important cover in return.
The best comparison therefore looks at costs and benefits together.
You will find more information on our [car insurance](page:car) page.

## What happens to my no-claims bonus level when I switch?
Perhaps you have been driving accident-free for many years and have reached a favourable bonus level with your current insurer.
This rating is not automatically carried over unchanged when you switch provider.
The new insurer assesses your driver profile and claims history according to its own rating system.
You must answer the questions about previous claims in the application correctly.
So compare the actual quote and not just the name of the bonus level.
> Have my current premium reviewed

## Do I have to go to the road traffic office when I switch insurance?
When you switch motor vehicle liability insurance, the change must also be recorded administratively by the responsible road traffic office.
The new insurer issues the electronic proof of insurance for this.
Depending on the canton, you may also have to submit your existing vehicle registration document in the original or present it in person.
Administrative procedures and fees can differ between cantons.
For example, the canton of Bern publishes its own instructions for switching insurance. There, the new insurance confirmation must arrive no later than the end of the existing cover.
So check with your cantonal road traffic office in good time.
**An important point:** compulsory liability cover must be maintained without interruption if you continue to use your vehicle on public roads.
[Official information on switching insurance in the canton of Bern (in German)](https://www.svsa.sid.be.ch/de/start/fahrzeuge/fahrzeug-anmelden/versicherungsnachweis-bestellen/versicherungswechsel.html)
`),
  form: {
    id: 'car-insurance-switch-request',
    heading: 'Switching your car insurance? Ask COLOS',
    intro: [
      'You don’t need to have decided which insurer to choose yet.',
      'Perhaps you just want to know when your contract ends. Or you want to compare a new quote with your existing policy.',
    ],
    title: 'Have a car insurance switch reviewed',
    description: 'Briefly describe why you want to switch. COLOS can contact you to discuss the next steps.',
    topicLabel: 'Why do you want to switch?',
    topics: ['Higher premium', 'Change of vehicle', 'Contract ending', 'Other question'],
    postcode: false,
    submit: 'Request an insurance switch',
    disclaimer: [
      'By submitting, you make a contact request. Your current insurance is not automatically cancelled and no new contract is concluded.',
    ],
  },
  faq: {
    h2: 'Frequently asked questions about switching car insurance',
    items: faq(`
### Can I switch my car insurance at any time?
No, not in principle.
You normally have to observe the contractual cancellation date. In certain situations, for example a change of vehicle, a premium adjustment or after an insured claim, an extraordinary right of cancellation may exist.
### What is the notice period for my car insurance?
The notice period is set out in your policy or the general terms and conditions.
It is often three months before the end of the contract. Some insurers offer shorter periods.
### Can I switch my car insurance if the premium goes up?
Under certain conditions, yes.
Check your insurer’s letter. It should enable you to see the type of premium adjustment and the applicable cancellation conditions.
### Can I switch insurance when buying a used car?
Yes, when there is a change of keeper or vehicle, you can generally choose insurance for the vehicle you are taking over.
Clarify the start of cover and the required vehicle registration before driving it.
### Is my car insurance cancelled automatically when I change vehicle?
When a vehicle is deregistered, the existing insurance can end automatically unless it is transferred to another vehicle.
Have the specific process confirmed by the insurer and the responsible road traffic office.
### Can I cancel my car insurance by email?
Many insurers accept cancellations electronically.
Check the intended communication channels and ask for written confirmation of receipt. Sending with proof of delivery is particularly sensible when deadlines are tight.
### Do I have to hand in my number plates when I switch?
Not automatically.
Whether new plates are needed depends on the specific registration situation. With a simple change of insurer, the proof of insurance is normally renewed and the vehicle registration document updated.
### Will I get back premiums I have paid in advance?
If a contract ends early, there may be a right to a pro rata refund.
Whether and how much is refunded depends on the reason for cancellation and the applicable rules.
### What happens to my previous claims?
With a new insurer, your previous claims may be relevant for the risk assessment.
Answer the relevant application questions completely and truthfully.
### Can I cancel only the fully comprehensive cover and keep the liability insurance?
Adjusting individual covers may be possible depending on the insurance contract.
Clarify the conditions with your insurer. Compulsory motor vehicle liability insurance must remain in place for a registered car used on the road.
### Is switching possible during a running lease?
In principle, switching insurer can also be possible for a leased vehicle.
However, the new policy must meet the requirements of the lease agreement, for example regarding fully comprehensive cover and other agreed securities.
### How do I find cheaper car insurance?
Compare offers for the same vehicle and a comparable driver profile.
Make sure the cover and deductibles are similar. Only then can you judge whether the new premium is really cheaper.
### Can COLOS review my existing contract?
You can send COLOS a request to discuss questions about your current policy and possible alternatives.
The team can clarify what support can be offered in your case.
`),
  },
  closing: section(`
## Don’t just switch to the cheapest insurance.
Switch to a solution whose benefits you understand and whose conditions suit your vehicle.
Perhaps you can reduce your premium. Perhaps you will get more suitable cover for a similar price. Or your current contract remains the most sensible choice.
> Have a car insurance switch reviewed now
~ A first contact with COLOS SA – no automatic cancellation and no obligation to sign up.
`),
  more: {
    h2: 'More information',
    links: [
      ['Compare car insurance', 'page:car'],
      ['All insurance services', 'page:services'],
      ['Contact COLOS', 'page:contact'],
      ['Legal information', 'page:legal'],
    ],
  },
}

export default body
