import { NextResponse } from "next/server"
import { OrganisationParticipantCheckoutError, prepareOrganisationParticipantCheckout } from "@/lib/organisation-participant-checkout"
import {
  INDEPENDENT_PARENT_UNIT_AMOUNT,
  SCHOOL_PARENT_UNIT_AMOUNT,
  checkoutRequestSchema,
  toStripeMetadata,
} from "@/lib/registration"
import { JanuaryZoomRegistrationError, readJanuaryZoomRegistrationUrl } from "@/lib/january-zoom-registration"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"
import {
  JanuaryParticipantPriceError,
  MidYearSchoolPriceError,
  MissingOfferingPriceError,
  UnsupportedOfferingJourneyError,
  assertConfiguredJanuaryParticipantPrice,
  assertConfiguredMidYearSchoolPrice,
  getPriceIdForJourney,
  getSiteUrl,
  getStripe,
  unavailableOfferingMessage,
} from "@/lib/stripe"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = checkoutRequestSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form and try again." },
        { status: 400 }
      )
    }

    const data = parsed.data
    if (
      data.offering === OFFERING_AGE_OF_AI &&
      (data.journey === "parent" || data.journey === "schoolParent")
    ) {
      readJanuaryZoomRegistrationUrl(data.journey)
    }
    const siteUrl = getSiteUrl()
    const stripe = getStripe()
    let metadata = toStripeMetadata(data)
    let cancelUrl = `${siteUrl}/register/cancelled?journey=${data.journey}&offering=${data.offering}`
    let priceId = ""

    if (data.journey === "organisationUser") {
      const prepared = await prepareOrganisationParticipantCheckout(
        data,
        (id) => stripe.prices.retrieve(id)
      )
      metadata = prepared.metadata
      priceId = prepared.priceId
      cancelUrl = `${siteUrl}${prepared.cancelPath}`
    } else {
      priceId = getPriceIdForJourney(data.journey, data.offering)
      if (data.offering === OFFERING_AGE_OF_AI && data.journey === "school") {
        await assertConfiguredMidYearSchoolPrice(
          (id) => stripe.prices.retrieve(id),
          priceId
        )
      }
      if (data.offering === OFFERING_AGE_OF_AI && data.journey === "parent") {
        await assertConfiguredJanuaryParticipantPrice(
          (id) => stripe.prices.retrieve(id),
          priceId,
          INDEPENDENT_PARENT_UNIT_AMOUNT
        )
      }
      if (data.offering === OFFERING_AGE_OF_AI && data.journey === "schoolParent") {
        await assertConfiguredJanuaryParticipantPrice(
          (id) => stripe.prices.retrieve(id),
          priceId,
          SCHOOL_PARENT_UNIT_AMOUNT
        )
      }
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: data.email,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${siteUrl}/register/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl,
      metadata,
    })

    if (!session.url) {
      return NextResponse.json(
        { error: "Unable to start checkout. Please try again or contact us." },
        { status: 500 }
      )
    }

    return NextResponse.json({ url: session.url })
  } catch (error) {
    if (error instanceof MissingOfferingPriceError) {
      console.error(error.message)
      return NextResponse.json(
        { error: unavailableOfferingMessage(error.journey) },
        { status: 503 }
      )
    }

    if (error instanceof JanuaryParticipantPriceError) {
      console.error("January participant price validation failed.")
      return NextResponse.json({ error: error.message }, { status: 503 })
    }

    if (error instanceof JanuaryZoomRegistrationError) {
      console.error("January Zoom registration is not configured.")
      return NextResponse.json(
        { error: "Payment for Parenting in the Age of AI is not available yet. Please contact PATI." },
        { status: 503 }
      )
    }

    if (error instanceof MidYearSchoolPriceError) {
      console.error(error.message)
      return NextResponse.json(
        { error: "Mid-year school registration is not available yet." },
        { status: 503 }
      )
    }

    if (error instanceof OrganisationParticipantCheckoutError) {
      console.error("Organisation participant checkout was rejected.")
      return NextResponse.json({ error: error.message }, { status: error.status })
    }

    if (error instanceof UnsupportedOfferingJourneyError) {
      console.error(error.message)
      return NextResponse.json(
        { error: "This registration cannot be completed online." },
        { status: 400 }
      )
    }

    console.error("Checkout session creation failed:", error)

    return NextResponse.json(
      { error: "Unable to start checkout. Please try again or contact us." },
      { status: 500 }
    )
  }
}
