import type Stripe from "stripe"
import { januarySchoolSuccessBody } from "./emails.ts"
import { validateZoomRegistrationUrl } from "./organisation-user-link.ts"
import {
  OFFERING_AGE_OF_AI,
  OFFERING_ANNUAL_ACCESS,
  readRegistrationOffering,
} from "./programme-id.ts"
import { ORGANISATION_PARTICIPANT_PRICE_LABEL } from "./registration.ts"

export const stripePaymentReceiptNote =
  "Stripe will also send a payment receipt to the email used at checkout."

export function confirmationCopy(session: Stripe.Checkout.Session) {
  const journey = session.metadata?.journey
  const offering = readRegistrationOffering(session.metadata)
  const email =
    session.customer_email ||
    session.metadata?.email ||
    "the email address provided"

  if (offering === OFFERING_AGE_OF_AI && journey === "school") {
    return {
      title: "School registration received",
      body: januarySchoolSuccessBody(email),
    }
  }

  if (
    offering === OFFERING_AGE_OF_AI &&
    (journey === "parent" || journey === "schoolParent")
  ) {
    return {
      title: "Registration received",
      body: `Thank you. You are registered for Parenting in the Age of AI, beginning Tuesday, 19 January 2027. The programme will be delivered live online over four Tuesday evenings. Your Zoom registration and access information will be sent separately before the programme begins. We will email confirmation to ${email}.`,
    }
  }

  if (offering === OFFERING_ANNUAL_ACCESS && journey === "school") {
    return {
      title: "Annual School Partnership received",
      body: [
        "Thank you. Your €499.95 Annual School Partnership with PATI has been received. It includes Parenting the Tech-Savvy Child and Parenting in the Age of AI.",
        "Parents at your school register once for €14.95 for both programme series during the relevant school year. Eligible teachers and staff receive both programmes and the relevant recordings. Programme recordings included with your registration remain available until 30 June 2027. PATI will send the relevant school-parent and teacher registration links separately. This partnership already includes the January programme, so the school should not purchase January School Programme Access separately.",
        `We will email confirmation to ${email}.`,
      ].join("\n\n"),
    }
  }

  if (offering === OFFERING_ANNUAL_ACCESS && journey === "organisation") {
    return {
      title: "Annual organisation registration received",
      body: [
        "Thank you. Your €999.95 annual organisation registration with PATI has been received. It includes Parenting the Tech-Savvy Child and Parenting in the Age of AI.",
        `PATI will provide your organisation-specific participant link separately. Participants register individually for ${ORGANISATION_PARTICIPANT_PRICE_LABEL}.`,
        `We will email confirmation to ${email}.`,
      ].join("\n\n"),
    }
  }

  if (journey === "schoolParent") {
    const schoolName = session.metadata?.schoolName
    const schoolLine = schoolName
      ? ` You identified your school as ${schoolName}.`
      : ""

    return {
      title: "Registration received",
      body: `Thank you. Your payment has been received.${schoolLine} We will email programme details to ${email}.`,
    }
  }

  if (journey === "organisationUser" && offering === OFFERING_AGE_OF_AI) {
    const organisationName = session.metadata?.organisationName || "your organisation"
    const zoomRegistrationUrl = validateZoomRegistrationUrl(
      session.metadata?.zoomRegistrationUrl || ""
    )
    const entitlement = `Thank you. Your ${ORGANISATION_PARTICIPANT_PRICE_LABEL} registration through ${organisationName} includes the Autumn Parenting the Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, the Spring programme recordings, and relevant access until 30 June 2027.`
    const zoom = zoomRegistrationUrl
      ? `Register with Zoom using the link below. Zoom will then email your personal joining link for the live sessions.\n\n${zoomRegistrationUrl}`
      : `We will email confirmation to ${email}.`

    return {
      title: "Registration received",
      body: [entitlement, zoom].join("\n\n"),
    }
  }

  if (journey === "organisationUser") {
    const organisationName = session.metadata?.organisationName
    const organisationLine = organisationName
      ? ` You identified your organisation as ${organisationName}.`
      : ""

    return {
      title: "Registration received",
      body: `Thank you. Your payment has been received.${organisationLine} We will email programme details to ${email}.`,
    }
  }

  return {
    title: "Registration received",
    body: `Thank you. Your payment has been received. We will email programme details to ${email}.`,
  }
}
