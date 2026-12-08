import type { LandingBody } from '../types'
import { faq, md, section, sections } from '../md'

const body: LandingBody = {
  h1: "Rental deposit guarantees in Switzerland",
  intro: md("Compare a bank deposit and a paid guarantee based on cash needs, tenancy duration and landlord requirements."),
  sections: sections(`
## Check how a bank deposit works
A cash deposit for residential accommodation must be held in an account in the tenant’s name. Article 257e of the Code of Obligations caps residential rental security at three months’ rent. Check the amount and setup with the property manager.

## Compare a paid guarantee
Confirm the landlord will accept it. Add up the premiums and fees over the expected tenancy. Ask when the guarantor might seek repayment from you after paying the landlord and how the guarantee ends.

[Fedlex – Code of Obligations, Art. 257e (French)](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr)

## Confirm the amount and form of security before handover
Check the lease for the security amount, the due date and the form the landlord accepts. For residential accommodation, article 257e of the Swiss Code of Obligations caps the amount at three months’ rent. The bank-account rule for cash or securities also applies to business premises, while the three-month cap applies to residential leases. If you are unsure which rent figure was used, ask the property manager to show the calculation in writing. Cantons can impose complementary rules.

If the property manager accepts a guarantee provider, confirm which certificates they recognise and whose name should appear. Confirm the effective date before giving up any security arrangement specified in the lease. An enquiry, indicative price or conversation with COLOS is not an accepted certificate. For a bank deposit, confirm the account is in the tenant’s name and retain proof of transfer. Treat first month’s rent and the security as separate payments.

Ask who should receive the evidence of security. If the guarantee starts on a different day from the tenancy, confirm the date required in writing and retain proof of sending. Before transferring money, verify the account details against the bank’s or property manager’s official documents. For a guarantee certificate, check the amount, property address and parties’ names before forwarding it.

## Compare the costs you pay and the funds you set aside
| Factor | Blocked bank deposit | Guarantee from a provider |
| At move-in | Security amount is held in the account | Premium and any fees quoted by the provider |
| During the lease | Funds are unavailable and bank charges may apply | Premiums follow payment and renewal terms |
| If a debt is established | Part of the deposit can be used to settle the claim | The provider can pay and seek repayment under the terms |
| When the lease ends | The account is released under the applicable rules | Guarantee and premiums end according to certificate and terms |
| When switching | Agree the new security before releasing the bank deposit | Obtain confirmation that the guarantee and billing have ended |

Imagine that the security amount is CHF 4 500. A bank deposit ties up that amount. A guarantee accepted by the manager could leave those funds available for moving or emergency costs, but you pay for the service. A hypothetical unchanged premium of CHF 180 a year would amount to CHF 180 in one year, CHF 540 in three and CHF 900 in five years, excluding fees and premium changes. The figures are illustrative. They do not represent a provider’s price. The CHF 4 500 on deposit is not a premium. You may receive it back on release, subject to valid claims. The practical costs of a deposit can include bank fees and the loss of access to that money.

Budget for your expected tenancy and a longer stay. For the guarantee, add joining fees, annual premiums and any other amounts listed in writing. Ask how the provider charges for part of a year or handles an end date partway through the billing period. For a deposit, work out how much cash is left after the first rent and moving expenses. If a later deposit is affordable, ask the landlord and provider whether you can switch and agree the dates so the arrangements do not overlap unnecessarily.

## If the landlord makes a claim
The guarantee provides security for the landlord. You still need to pay your rent. If the provider pays a debt for which you are liable, it may recover the payment from you according to the contract. Before signing, ask what documents are needed, how long you have to respond and when recovery from you is possible. If you receive a claim, ask for the amount, reason, itemisation and supporting documents. A payment from the provider does not establish that your obligations are settled.

Keep the check-in and check-out reports, dated photographs, written reports of defects and confirmation that the keys were returned. If you dispute a claim, ask the competent conciliation authority about the procedure. For damage to the rented property, separately check whether [personal liability insurance](page:liability) could respond. Your furniture and possessions are a matter for [household contents insurance](page:household) under its own terms.

## Arrange release after the lease
For a bank deposit, Swiss law provides for release with both parties’ agreement, an unopposed payment order or an enforceable judgment. If the landlord has not pursued a claim through the statutory channels within one year of the end of the lease, you can request release from the bank. Ask what documents the bank needs. Use the actual end of the lease, which can differ from the date you move out.

For a paid guarantee, find out who must send the release to the provider and when premiums stop. Returning the keys or signing an inspection report does not on its own close every contract. Keep the final confirmation. If an amount remains due, request a statement and clarify payment dates before treating the guarantee as ended.

## Prepare a comparison with COLOS
List the required amount, move-in date, accepted form of security and any written price you already have. Note what remains to check: validity for key handover, expected tenancy length, switching terms, claim procedure and final release. Leave identity documents and banking details out of the initial form. The parties concerned must confirm any approval and acceptance.

## Budget for two homes when tenancy dates overlap
Suppose the new lease starts on 1 April and the old one ends on 30 April. The security for the old home may still be tied up when you collect the new keys. Put both dates in your budget and assume initially that you must arrange new security without using the old deposit. Ask the outgoing manager how release works and the new manager which forms of security are acceptable.

If you move in with other people, confirm who should appear on the lease and the account or certificate. Ask what has to change if someone leaves the tenancy. Existing security does not automatically transfer to another address or lease. Keep each home’s separate confirmation, security amount and contact for its release.
`),
  form: {
    id: 'rental-guarantee-advice',
    product: 'rentDeposit',
    heading: "Request rental deposit guarantee advice",
    intro: [],
    title: "Request rental deposit guarantee advice",
    description: "Include the amount, move-in date and accepted form of security. Leave out identity documents.",
    topicLabel: '',
    topics: [],
    postcode: false,
    submit: "Send my enquiry",
    disclaimer: ["This form requests a consultation.","[Privacy policy](page:privacy)"],
  },
  faq: {
    h2: "Frequently asked questions",
    items: faq(`
### Do I get a premium back like a deposit?
A premium pays for the guarantee service. Check fees, renewal and recovery in the written terms.

### Must the manager accept a guarantee instead of a bank deposit?
Check the lease and obtain written confirmation of the form of security and certificate they accept before arranging it.

### Might I have to repay a guarantee provider that pays the landlord?
The provider can seek repayment under the terms if it pays an amount for which you are liable.

### Can I switch from a paid guarantee to a deposit during the lease?
Check the landlord’s consent and ask the provider to confirm when the certificate and billing will end.

### Does the guarantee cover my furniture?
The security is for the landlord. Check separate household contents insurance for your own belongings.

### What if I dispute a claim?
Request the written reasons and evidence. Contact the competent conciliation authority for information about the procedure and applicable deadlines.
`),
  },
  closing: section("## Request rental deposit guarantee advice\nInclude the amount, move-in date and accepted form of security. Leave out identity documents."),
  more: {
    h2: "Related guidance",
    links: [["Household contents insurance", 'page:household']],
  },
}

export default body
