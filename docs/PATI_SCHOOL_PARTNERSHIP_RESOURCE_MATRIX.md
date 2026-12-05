# PATI school partnership resource matrix

**Internal planning document. 5 December 2026.**

The Schools-page prototype represents the intended value architecture. No new resource should be promised on Production until its status, owner, review requirement and delivery date are confirmed.

The Schools page presents two Academic Year 2026/27 offers. The price states below are separate:

- Approved commercial decision: the Mid-Year School Partnership new-sale price is €249.95.
- Code implementation: new checkout and invoice validation use €249.95. This is in the working tree and has not been committed or deployed.
- Test-mode Stripe: a new EUR 249.95 Price was created in Stripe test mode, the previous €199.95 Price was left active, and a test checkout session resolved to EUR 249.95. Vercel Preview environment variables were not changed, so the Preview registration action stays disabled.
- Production Stripe: not changed. The transaction is not live.

The Schools page now presents:

- Full Academic Year Partnership — €499.95, at `/register/school`. This checkout is unchanged.
- Mid-Year School Partnership — €249.95 is the approved new-sale price for Academic Year 2026/27. The code accepts a new checkout only when `STRIPE_PRICE_AI_SCHOOL` is a Stripe Price of exactly EUR 249.95. The previous €199.95 Price, if supplied as `STRIPE_PRICE_AI_SCHOOL_PREVIOUS`, is recognised for completed transactions and is not used for a new sale. This document does not mean the Production Stripe configuration has been changed.
- Participating-school parent registration — €14.95, unchanged.

Full academic year means the Autumn series and the Spring series. Mid-year means the live Spring series, with Autumn recordings for individually registered paying parents and Spring recordings for eligible staff. Both offers end on 30 June 2027. Neither creates an entitlement or obligation for 2027/28. A Full Academic Year Partner school already has Spring series access and must not purchase the Mid-Year School Partnership.

Do not describe the €249.95 transaction as live. Production still needs its own Stripe Price, and Preview needs that Price in its own environment variables. Do not mark a proposed resource as completed because it appears on the prototype.

Status labels used below:

- Existing
- Existing but needs packaging
- To create
- Requires clinical review
- Requires legal/privacy review
- Future enhancement

Where a resource still has to be written and also needs review, the review status is used and the Notes column says that it is not yet created. Uncertain items are marked conservatively. “Existing” is reserved for programmes, routes, recordings, schedules, feedback collection, the research summary, and ready-to-share communications in some form. Channel-specific templates and briefing packs are not marked Existing.

Target delivery points are planning labels, not confirmed dates. “Confirm before Production” means the item must not be treated as a live promise.

## Parent programme access

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Parenting the Tech-Savvy Child, live | Parents | Included live | Not included as live school participation | Existing | No for the programme itself | In use for the Autumn series | Parents who join for the Spring series receive the Autumn recordings, not live Autumn sessions. |
| Parenting in the Age of AI, live | Parents and eligible staff | Included | Included | Existing | No for the programme itself | Spring series, live from January 2027 | Do not change the programme page from this prototype. |
| Live online parent sessions | Registered parents | Both series | Spring series only | Existing | No | Scheduled live dates | The school does not manage session access. |
| Programme recordings until 30 June | Entitled participants | Both series until 30 June 2027 | Paying parents: Autumn recordings and Spring recordings. Eligible staff: Spring recordings only. | Existing | No for the access period | Until 30 June 2027 | The access period is confirmed. Do not invent the delivery mechanism. |
| Participating-school parent registration at €14.95 | Parents | Once, covering both series | Once, covering Autumn recordings plus the live Spring series and its recordings | Existing | No | Existing parent registration routes | Do not change the price, form, or checkout. The school does not collect this payment. |
| Programme schedules | School contact, parents, staff | Both series | Spring series, plus the Autumn recording entitlement for paying parents | Existing | No | In use | Packaging into a Board or PA leave-behind is separate. |
| Programme summaries and follow-up materials | Parents and staff | Both series | Spring-relevant | Existing but needs packaging | Yes, before Production itemisation | Confirm before Production | Do not treat unpublished summary sheets as already issued. |

## Ready-to-share communications

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ready-to-share school communications, in some form | School contact, then parents | Included across the year | Spring pack only | Existing but needs packaging | Yes, for the full set | School onboarding pack | Communications exist in some form. That is not confirmation of every channel below. |
| Full-year communications calendar | School contact | Included | Not included | Existing but needs packaging | Yes | Confirm before Production | The Mid-Year School Partnership supports the Spring series, not both series. |
| Principal’s introductory parent email | Principal and parents | Included | Spring version in the Spring pack | Existing but needs packaging | Yes | Onboarding or Spring pack | Channel-specific copy is not confirmed as a complete set. |
| School-app notice | Parents | Included | Spring pack | Existing but needs packaging | Yes | Onboarding or Spring pack | Confirm the channel is actually supported before Production. |
| Newsletter copy | Parents | Included | Spring pack | Existing but needs packaging | Yes | Onboarding or Spring pack | Channel-specific template. |
| Short WhatsApp message | Parents | Intended | Spring pack if confirmed | To create | Yes | Confirm before Production | Not confirmed as an already supported channel. |
| Printable programme notice | Parents and school display | Intended | Spring pack if confirmed | To create | Yes | Confirm before Production | Not confirmed as an existing printed asset. |
| Registration instructions | School contact and parents | Included | Included | Existing but needs packaging | Yes | Onboarding or Spring pack | Registration routes exist. The instruction pack is not confirmed as packaged. |
| Programme reminders | Parents, via the school and PATI | Included, without a stated frequency | Spring series | Existing but needs packaging | Yes | During the relevant series | Do not promise a weekly reminder cadence. |
| Recording reminders | Entitled participants | Included, without a stated frequency | Entitled recordings only | Existing but needs packaging | Yes | During the access period | Do not describe the recording delivery mechanism. |
| Feedback invitation | Registered parents | After each programme, and at year end | Spring feedback | Existing but needs packaging | Yes | After the relevant programme | Parent feedback collection exists in some form. |
| Spring series communications | School contact and parents | Included | This is the Spring pack | Existing but needs packaging | Yes | Spring communications pack | Full Academic Year Partner schools receive this inside the partnership. They do not purchase the Mid-Year School Partnership. |

## Practical family resource library

These are educational templates and guidance. They are not legal advice, formal school policies, or individually tailored clinical advice.

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Family technology agreement template | Families | Intended in the full library | Only if confirmed as Spring-relevant | Requires legal/privacy review | Yes, legal or privacy review | Confirm before Production | Not yet created. Do not present it as a contract or school policy. |
| Household technology-policy template | Families | Intended in the full library | Only if confirmed as Spring-relevant | Requires legal/privacy review | Yes, legal or privacy review | Confirm before Production | Not yet created. A household template is not a formal school policy. |
| Age-and-stage guidance | Parents | Intended in the full library | Only if confirmed as Spring-relevant | Requires clinical review | Yes, clinical review | Confirm before Production | Not yet created. Not individually tailored clinical advice. |
| Device and bedtime routines | Families | Intended in the full library | Only if confirmed as Spring-relevant | Requires clinical review | Yes, clinical review | Confirm before Production | Not yet created. |
| New-phone preparation checklist | Families | Intended in the full library | Only if confirmed as Spring-relevant | To create | Yes | Confirm before Production | Practical checklist. Not a product recommendation. |
| Gaming guidance | Parents | Intended in the full library | Only if confirmed as Spring-relevant | Requires clinical review | Yes, clinical review | Confirm before Production | Not yet created. |
| Social-media conversation guide | Parents | Intended in the full library | Only if confirmed as Spring-relevant | Requires clinical review | Yes, clinical review | Confirm before Production | Not yet created. |
| AI-at-home guidance | Parents | Intended in the full library | Intended as Spring-relevant, subject to review | Requires clinical review | Yes, clinical review | Confirm before Production | Not yet created. Do not imply it certifies AI use. |
| Parental-controls orientation | Parents | Intended in the full library | Only if confirmed as Spring-relevant | To create | Yes, and confirm whether a privacy review is needed | Confirm before Production | Orientation only. Not a product endorsement or tailored advice. |
| Family discussion questions | Families | Intended in the full library | Only if confirmed as Spring-relevant | To create | Yes | Confirm before Production | Not yet created. |
| Module action summaries | Parents and staff | Both series | Spring-relevant | Existing but needs packaging | Yes | Confirm before Production | Distinct from the live programme, which does exist. |

## Teacher and staff access

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Free access for eligible teachers and staff | Eligible staff | Both programmes and the relevant recordings | Spring series and its recordings only | Existing | No for the entitlement | Existing staff registration routes | Do not invent the eligibility verification process. Mid-year staff do not receive the Autumn recording library. |
| Staff registration instructions | School contact and staff | Included | Included for the Spring series | Existing but needs packaging | Yes | Onboarding or Spring pack | The route exists. The instruction pack is not confirmed as packaged. |
| Staff programme briefing | Eligible staff | Both series | Spring series | Existing but needs packaging | Yes | Confirm before Production | Not confirmed as a packaged briefing. |
| Concise module summaries | Eligible staff | Both series | Spring series | Existing but needs packaging | Yes | Confirm before Production | Same packaging gap as parent summaries. |
| Relevant recordings | Eligible staff | Both series until 30 June 2027 | Spring recordings until 30 June 2027 | Existing | No for the entitlement | Until 30 June 2027 | Delivery mechanism remains unconfirmed. |
| Discussion prompts for staff meetings | Staff teams | Intended | Spring-relevant if created | To create | Yes | Confirm before Production | Not yet created. |
| Guidance supporting consistency between school and parent messages | Staff | Intended | Spring-relevant if created | To create | Yes | Confirm before Production | Not yet created. The school is not asked to become the technology expert. |

## Parents’ Association toolkit

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PA programme briefing | Parents’ Association | Included | Spring AI briefing | Existing but needs packaging | Yes | Confirm before Production | The association promotes. It does not build the programme or collect payments. |
| Short presentation deck | Parents’ Association | Intended | Spring version if created | To create | Yes | Confirm before Production | Not confirmed as an existing deck. |
| Parent invitation copy | Parents’ Association and parents | Included | Spring pack | Existing but needs packaging | Yes | Onboarding or Spring pack | Related to communications that exist in some form. |
| Promotional materials | Parents’ Association | Intended across both cycles | Spring cycle | Existing but needs packaging | Yes | Confirm before Production | Do not itemise unspecified formats as already printed. |
| Discussion questions | Parents’ Association | Intended | Spring-relevant if created | To create | Yes | Confirm before Production | Not yet created. |
| Family-needs survey template | Parents’ Association | Intended | Not assumed | To create | Yes | Confirm before Production | Not a research instrument until separately reviewed. |
| Feedback template | Parents’ Association | Intended | Spring feedback if packaged | To create | Yes | Confirm before Production | Parent feedback collection exists. This template does not yet. |
| Programme-theme summary | Parents’ Association | Both series | Spring theme | Existing but needs packaging | Yes | Confirm before Production | Themes can be drawn from the existing programmes once packaged. |

## Board of Management briefing

This material supports discussion. It is not legal, regulatory, or formal policy advice.

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| One-page partnership overview | Board of Management | Included | Spring AI briefing version | Existing but needs packaging | Yes | Confirm before Production | Not confirmed as a packaged one-page brief. |
| Programme purpose and schedule | Board of Management | Both series | Spring series | Existing but needs packaging | Yes | Confirm before Production | Schedules exist. The Board leave-behind does not yet. |
| PATI research summary | Board of Management | Included | Included where the Spring briefing uses it | Existing | Yes, before a shortened Board version is published | Confirm before Production | Use the published research summary only. Do not add new figures. |
| Parent-engagement overview | Board of Management | Intended | Not assumed | To create | Yes | Confirm before Production | Not yet created. |
| Discussion questions | Board of Management | Intended | Spring briefing if created | To create | Yes | Confirm before Production | Supports discussion. Not policy advice. |
| Anonymised feedback themes | Board of Management | Intended at year end | Spring themes only if produced | To create | Yes | End-of-year review, once confirmed | Feedback collection exists. An anonymised theme report is not confirmed. |
| End-of-year summary | Board and school contact | Included | Not the full-year summary | Existing but needs packaging | Yes | End-of-year review, once confirmed | Full Academic Year Partnership only. |
| Possible priorities for the following academic year | Board of Management | Intended | Not included | Future enhancement | Yes | After a syllabus-review process exists | Do not imply that suggestions are adopted. |

## Programme development

Not every suggestion will be adopted.

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Parent feedback after each programme | Registered parents | Autumn series, Spring series, and end of year | Spring series | Existing but needs packaging | Yes, for the repeated cadence | After each relevant programme | Collection exists in some form. The full cadence is not confirmed. |
| School-coordinator feedback | School contact | Included | Spring series | To create | Yes | Confirm before Production | Part of the formal feedback framework still to be created. |
| Parents’ Association feedback | Parents’ Association | Included | Spring series | To create | Yes | Confirm before Production | Not yet a confirmed process. |
| Opportunity to propose future topics | Schools, staff, and Parents’ Associations | Intended | Intended for Spring-series input | Future enhancement | Yes | After the feedback framework exists | Do not imply adoption. |
| Participation in syllabus review | Schools, staff, and Parents’ Associations | Intended | Spring-series input only, not both series | To create | Yes | Confirm before Production | The syllabus-review process is not confirmed. |
| Anonymised summary findings | School contact, PA, and Board | Intended | Spring findings if produced | To create | Yes | Confirm before Production | Must stay anonymised. Do not invent findings. |
| Early visibility of upcoming programme themes | Participating schools | Intended | Not assumed beyond the Spring series | Future enhancement | Yes | After themes are approved for sharing | Visibility is not a promise that a theme will run. |

## Commercial routes

| Resource | Primary audience | Full Academic Year Partnership | Mid-Year School Partnership | Current status | Approval required | Target delivery point | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| School registration at €499.95 | School | This is the offer | Must not be purchased in addition | Existing | No | `/register/school` | Price, form, and checkout unchanged. |
| School registration at €249.95 | School joining for the Spring series | Already included, so do not purchase | Approved new-sale price | Code implemented. Stripe Price must be verified in each environment | Yes, before treating the transaction as live | `/register/ai/school` only when the configured Price is EUR 249.95 | Do not edit the existing €199.95 Stripe Price. Keep it for historic recognition through `STRIPE_PRICE_AI_SCHOOL_PREVIOUS`. Do not describe Production as live until that environment has its own verified €249.95 Price. |
| Parent registration at €14.95 | Parents at a participating school | Once for both series | Once for Autumn recordings plus the live Spring series and its recordings | Existing | No | Existing parent routes | Not changed by the Schools-page prototype. |

## Production hold

Do not deploy the Schools-page prototype to Production until this matrix is approved. Approval needs a named owner, a review decision, and a delivery point for every item the public page lists. Items marked To create, Requires clinical review, Requires legal/privacy review, Future enhancement, or Existing but needs packaging are not operationally confirmed. The €249.95 transaction is not operationally confirmed.
