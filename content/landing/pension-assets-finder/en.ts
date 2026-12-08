import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "LPP Finder: trace forgotten Swiss pension assets",
  intro: md("Identify institutions that may hold old occupational pension assets and find the official search procedure."),
  sections: sections(`
## Start with the employer and institution you can identify
When you leave a Swiss pension fund before retirement, the exit benefit usually goes to the new employer’s fund or to a vested benefits institution. A balance can become difficult to trace after several jobs, a break in employment, a move abroad or a change of name or address. An old payslip can help establish where you worked. It does not establish that a pension balance still exists. Check whether a later statement already records the transfer.

List your employers, approximate employment dates and any former names you used. Check pension certificates, leaving statements and correspondence for the name of the pension fund, bank foundation or insurer. Keep those documents for your own records. If you recognise the institution, use the contact details on its official website and ask it what evidence it needs to trace the transfer. The Federal Social Insurance Office explains where to turn when ordinary enquiries do not identify the fund. [FSIO – changing jobs and vested benefits](https://www.bsv.admin.ch/dam/en/sd-web/cwZHEQJEqC2o/bsv-merkblatt-stellenwechsel-en.pdf)

| Your situation | Where to start |
| A fund or vested benefits institution is named on the statement | Ask it whether it still holds assets or where it sent them |
| Several former employers but no recognisable institution | Reconstruct the employment dates and use the Central Office search |
| A move abroad followed by old correspondence stopping | Check old contact details and provide your current address to the official body |
| A survivor or representative needs to enquire | Use the official form for that situation and follow its evidence instructions |

## Send an official search to the 2nd Pillar Central Office
If the institution remains unclear, use the [official Central Office search form](https://sfbvg.ch/en/tasks/enquiry-about-occupational-benefit-credit-balances/online-form) from the LOB Guarantee Fund. The official search is free. The office compares the information you supply with reports from pension institutions. Check its information sheet and choose the form option for your own enquiry, a death, representation or divorce proceedings, as applicable. If acting on behalf of someone else, follow the official requirement for a power of attorney and any other evidence.

Completing the form online does not send it. Follow the Central Office instructions to print, sign and send the form through its designated postal or email channel. Check the current information on the official website before sending anything. If the official procedure asks for an AHV number or supporting documents, send that information directly to the authorised recipient. The form explains which supporting copies can help and says not to send originals. Do not put AHV numbers, identification documents or pension statements in the COLOS consultation form.

## Read the reply as a lead to follow up
A match identifies one or more potential institutions. It does not show what they currently hold or establish entitlement to payment. Contact each named institution through its verified channel. Ask for confirmation of identity requirements and the status of the assets, including whether they were transferred or already paid. If the balance is confirmed and you want to understand the options for transferring or preserving it, use the [vested benefits guide](page:vested-benefits). Ask the institution to confirm any conditions for payment.

A search without a match does not tell you where every former contribution went. Review dates and former names, then ask a former employer, successor company or known pension fund for transfer records. If you uncover new information, ask the Central Office whether it can assist with the next check. For example, a person worked for two employers, moved abroad and only has a certificate from the second job. They can first ask the second fund whether an earlier balance was transferred in, then use the official search if the first fund remains unidentified.

## Get help preparing your next step
COLOS can help you decide what to ask, organise a chronology or understand the difference between a search and a transfer. The Central Office conducts the official search. The relevant pension institution confirms the balance and any rights to it. For current affiliation and employee benefits, see [occupational pension](page:employer-pension). For coordinating pension income and withdrawals with household expenses, see [retirement planning](page:retirement-planning).

In your first enquiry, say whether the previous employer or fund is known and whether the difficulty is an old transfer, a move abroad or understanding a reply. Give approximate periods if useful. Leave out identification numbers and copies of documents.
`),
  form: {
    id: 'pension-assets-finder-advice',
    heading: "Ask a question about the process",
    intro: [],
    title: "Ask a question about the process",
    description: "Include your general question only. Leave out your social security number and identity documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Does this COLOS form initiate the official search?
No. It requests advice about the process. Use the Central Office form and follow its official submission instructions.
### Is there a charge for the official lookup?
The Federal Social Insurance Office describes it as a free search. Check that you are using the LOB Guarantee Fund website.
### Who can confirm how much is held?
Contact the institution identified in the reply. It can review its records and tell you what it needs to verify any balance.
### What if I no longer live in Switzerland?
Use the official instructions and provide a current address to the Central Office. A move abroad does not determine whether a balance exists or can be paid.
### Can I search for someone who has died?
The form has a procedure for an enquiry after a death. Follow the official instructions for details about the deceased and the person making the enquiry.
### Does a match mean I can withdraw immediately?
A match helps identify an institution. The institution must confirm the assets and the applicable transfer or payout conditions.
`),
  },
  closing: section("## Ask a question about the process\nInclude your general question only. Leave out your social security number and identity documents."),
  more: {
    h2: "Related guidance",
    links: [["Transfer known vested benefits", 'page:vested-benefits']],
  },
}

export default body
