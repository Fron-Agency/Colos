import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

// Translation (en-CH) of the French source lausanne/fr (FR-02, general brokerage revision of
// 2026-11-25). Same facts: sales office Rue de Lausanne 75, 1020 Renens; head office Evionnaz;
// no office in the city of Lausanne.
const body: LandingBody = {
  h1: 'Insurance broker near Lausanne',
  intro: md(`
Do you live in Lausanne or the surrounding area and want to review your insurance?
COLOS SA is an insurance broker that supports you from its sales office in Renens, close to Lausanne.
Health, car, household contents, personal liability, pension, legal protection, travel or pet insurance: tell us about your situation and we will help you clarify your needs and what to compare.
You do not need to know the technical terms or to have chosen an insurer before contacting us.
> Request advice
~ Your request is passed on to the COLOS team. Sending the form does not cancel or take out any insurance.
`),
  sections: [],
  form: {
    id: 'request-advice',
    heading: 'Let’s talk about your insurance, in Lausanne and the region',
    intro: [
      'Would you like an existing policy reviewed, cover for a new vehicle or home, or help preparing a switch of insurer?',
      'Choose the type of insurance and leave the contact details we need to reply.',
    ],
    title: 'Request insurance advice',
    description: 'Tell us what you need and how to reach you. Please do not include any medical diagnosis in this form.',
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: 'Send my request',
    disclaimer: [
      'Your information is used to handle your contact request. Please read our privacy policy.',
    ],
  },
  after: sections(`
## One broker for all your insurance
Insurance policies are often taken out at different times, with several companies, without an overall view.
A broker helps you look at these contracts together: what is covered, where cover overlaps and what may be missing.
COLOS SA advises you on, among others:
- [health insurance](page:health), basic (KVG/LAMal) and supplementary, with our [premium calculator](page:calculator);
- [car insurance](page:car): liability, partial or fully comprehensive (casco) cover;
- [household contents insurance](page:household) for your belongings and [personal liability insurance](page:liability) for damage caused to others;
- [life insurance and pension planning](page:life), including pillar 3;
- [legal protection](page:legal-protection), [travel insurance](page:travel) and [pet insurance](page:pets).
You can come with a current policy, an offer you have received or simply a question.
> Have my insurance reviewed

## An office in Renens, near Lausanne
COLOS SA has its registered office in Evionnaz, in the canton of Valais, and a sales office at Rue de Lausanne 75, 1020 Renens, in the canton of Vaud.
COLOS has no branch in the city of Lausanne itself: the Renens office lets you reach a team that works in the region.
If you would like to visit, please arrange an appointment with the team in advance.
> Contact the Renens office

## What people most often ask us about
### Health insurance
Understanding a new premium, choosing a deductible or an insurance model, preparing a switch of insurer or insuring a child.
Basic health insurance premiums depend among other things on your municipality of residence (premium region), your age, the deductible and the model you choose. The [calculator](page:calculator) compares them for where you live.
To switch on 1 January, your cancellation of basic insurance must reach your insurer by 30 November at the latest. Our guide to [switching health insurance](page:switch-health) explains the steps.
### Cars and mobility
A new vehicle, a lease, a premium increase or deciding between partial and fully comprehensive cover.
Motor vehicle liability insurance is compulsory in Switzerland; casco cover is optional and depends on the value of the vehicle and your situation.
### Home, moving and family
Moving within the region, having a child or setting up home together are good moments to review household contents, personal liability and pension cover.
If you have just arrived in Switzerland, our guide for [newcomers](page:health-newcomers) summarises the health insurance obligations.

## How your request works
### 1. Describe what you need
Choose the type of insurance, enter your contact details and, if you like, a short explanation. A few words are enough, for example “review my household insurance after moving”.
### 2. Your request reaches COLOS
Once sent, your request is passed on to the team so that they can contact you.
The form does not create a policy or a personalised premium.
### 3. You clarify the next steps
The conversation clarifies the information needed to look at the relevant options.
The insurer’s contract documents are binding, and the decision is yours.
> Send my request now

## Company information you can check
When you ask for advice, you share personal information: it is natural to want to know who you are dealing with.
COLOS SA publishes its business contact details, its registered office in Evionnaz, its sales office in Renens and its legal information.
Read our [legal notice](page:legal) and [privacy policy](page:privacy) before filling in the form.
We promise neither guaranteed savings nor an instant offer.
`),
  faq: {
    h2: 'Frequently asked questions about our insurance brokerage near Lausanne',
    items: faq(`
### What does an insurance broker do?
A broker helps you understand your needs, read your policies and compare insurance solutions. The final choice of insurance is yours.
### Does COLOS have a branch in the city of Lausanne?
No. COLOS has a sales office in Renens, Rue de Lausanne 75, 1020 Renens, near Lausanne, and its registered office in Evionnaz.
You can send a request from this page wherever you live in the area.
### Which types of insurance can I contact you about?
Health insurance (basic and supplementary), car, household contents, personal liability, life and pension, legal protection, travel and pets.
### Does the premium calculator cover all insurance?
No. The calculator compares basic health insurance premiums published on Priminfo. For other insurance, the form asks a few short questions depending on the type you choose.
### How much does advice cost?
Remuneration and any fees should be clarified before you commit to anything.
If this matters to you, mention it directly in the form.
### Will the form give me an offer straight away?
No. It passes your request on to COLOS so that we can contact you and clarify your needs.
### Does sending the form cancel my current policy?
No. A contact request does not cancel any insurance or take out a new one.
### What should I prepare?
To start with, your name, a way to contact you and the subject of your request are enough.
During the conversation, your current policy or an offer you have received can help. Please do not send medical information through the form.
`),
  },
  closing: section(`
## Looking for an insurance broker near Lausanne?
Tell us what you would like to understand or review.
With COLOS SA, the first step is simple: choose the type of insurance, leave your contact details and send the form.
> Ask COLOS for advice
~ COLOS SA — Sales office: Rue de Lausanne 75, 1020 Renens. Registered office: Route du Simplon 51, 1902 Evionnaz.
`),
  more: {
    h2: 'Further information',
    links: [
      ['Our insurance', 'page:services'],
      ['Health insurance in Switzerland', 'page:health'],
      ['Premium calculator', 'page:calculator'],
      ['Contact us', 'page:contact'],
    ],
  },
}

export default body
