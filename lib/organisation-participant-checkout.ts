import { OFFERING_AGE_OF_AI } from "./programme-id.ts"
import {
  ORGANISATION_INVITATION_INVALID_MESSAGE,
  organisationParticipantRegistrationPath,
  verifyOrganisationInvitation,
} from "./organisation-user-link.ts"
import { toStripeMetadata, type CheckoutRequest } from "./registration.ts"
import {
  OrganisationParticipantPriceError,
  assertConfiguredOrganisationParticipantPrice,
  getPriceIdForJourney,
} from "./stripe.ts"

type PriceRecord = {
  active?: boolean
  currency?: string | null
  unit_amount?: number | null
}

export class OrganisationParticipantCheckoutError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "OrganisationParticipantCheckoutError"
    this.status = status
  }
}

export async function prepareOrganisationParticipantCheckout(
  data: Extract<CheckoutRequest, { journey: "organisationUser" }>,
  retrievePrice: (priceId: string) => Promise<PriceRecord>,
  nowMs = Date.now()
) {
  if (data.offering !== OFFERING_AGE_OF_AI) {
    throw new OrganisationParticipantCheckoutError(
      "This registration cannot be completed online.",
      400
    )
  }

  const verified = verifyOrganisationInvitation(data.invitation, nowMs)
  if (!verified.ok || verified.invitation.offering !== data.offering) {
    throw new OrganisationParticipantCheckoutError(ORGANISATION_INVITATION_INVALID_MESSAGE, 400)
  }

  if (data.organisationName.trim() !== verified.invitation.organisationName) {
    throw new OrganisationParticipantCheckoutError(ORGANISATION_INVITATION_INVALID_MESSAGE, 400)
  }

  const priceId = getPriceIdForJourney("organisationUser", OFFERING_AGE_OF_AI)
  try {
    await assertConfiguredOrganisationParticipantPrice(retrievePrice, priceId)
  } catch (error) {
    if (error instanceof OrganisationParticipantPriceError) {
      throw new OrganisationParticipantCheckoutError(
        "This €24.95 registration is not available from this environment yet.",
        503
      )
    }
    throw error
  }

  const metadata = toStripeMetadata({
    ...data,
    organisationName: verified.invitation.organisationName,
    offering: OFFERING_AGE_OF_AI,
  })
  delete metadata.invitation
  metadata.invitationVersion = String(verified.invitation.version)
  metadata.zoomRegistrationUrl = verified.invitation.zoomRegistrationUrl

  return {
    priceId,
    metadata,
    cancelPath: organisationParticipantRegistrationPath(data.invitation),
  }
}
