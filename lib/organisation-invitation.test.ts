import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { describe, it } from "node:test"
import { formatOpsEmail, formatPurchaserEmail } from "./emails.ts"
import { prepareOrganisationParticipantCheckout } from "./organisation-participant-checkout.ts"
import {
  ORGANISATION_INVITATION_INVALID_MESSAGE,
  ORGANISATION_INVITATION_VERSION,
  createOrganisationInvitation,
  dublinEndOfDayUnix,
  organisationInvitationUrl,
  registrationCancelPath,
  sealOrganisationInvitationPayload,
  validateZoomRegistrationUrl,
  verifyOrganisationInvitation,
} from "./organisation-user-link.ts"
import { OFFERING_AGE_OF_AI, OFFERING_TECH_SAVVY } from "./programme-id.ts"
import {
  MID_YEAR_SCHOOL_PRICE_LABEL,
  MID_YEAR_SCHOOL_UNIT_AMOUNT,
  ORGANISATION_PARTICIPANT_PRICE_LABEL,
  ORGANISATION_PARTICIPANT_UNIT_AMOUNT,
  SPRING_ACCESS_EXPIRES_AT_MS,
  checkoutRequestSchema,
} from "./registration.ts"
import { confirmationCopy } from "./registration-success.ts"
import { getPriceIdForJourney } from "./stripe.ts"
import type Stripe from "stripe"

const SECRET = "test-only-organisation-link-secret"
const ORGANISATION = "Northwind Example Ltd"
const ZOOM_URL = "https://zoom.us/webinar/register/WN_example"
const ZOOM_SUBDOMAIN_URL = "https://us06web.zoom.us/webinar/register/WN_example"
const NOW = Date.parse("2027-01-15T12:00:00.000Z")
const EXPIRY = dublinEndOfDayUnix("2027-06-30")

async function withSecret<T>(run: () => Promise<T> | T) {
  const previous = process.env.ORGANISATION_USER_LINK_SECRET
  process.env.ORGANISATION_USER_LINK_SECRET = SECRET
  try {
    return await run()
  } finally {
    if (previous === undefined) {
      delete process.env.ORGANISATION_USER_LINK_SECRET
    } else {
      process.env.ORGANISATION_USER_LINK_SECRET = previous
    }
  }
}

function invitation(overrides: Partial<Parameters<typeof createOrganisationInvitation>[0]> = {}) {
  return createOrganisationInvitation({
    organisationName: ORGANISATION,
    offering: OFFERING_AGE_OF_AI,
    expiresAt: EXPIRY,
    zoomRegistrationUrl: ZOOM_URL,
    nowMs: NOW,
    ...overrides,
  })
}

function checkoutData(token: string, organisationName = ORGANISATION) {
  return {
    journey: "organisationUser" as const,
    offering: OFFERING_AGE_OF_AI,
    firstName: "Alex",
    lastName: "Example",
    email: "employee@example.test",
    organisationName,
    invitation: token,
    termsAccepted: true as const,
  }
}

function paidSession(metadata: Record<string, string>, amount = ORGANISATION_PARTICIPANT_UNIT_AMOUNT) {
  return {
    id: "cs_test_organisation_participant",
    object: "checkout.session",
    amount_total: amount,
    currency: "eur",
    customer_email: "employee@example.test",
    payment_status: "paid",
    metadata,
  } as Stripe.Checkout.Session
}

describe("organisation invitation", () => {
  it("opens a valid Spring invitation for a fictional organisation", async () => {
    await withSecret(() => {
      const token = invitation()
      const verified = verifyOrganisationInvitation(token, NOW)
      assert.equal(verified.ok, true)
      if (!verified.ok) return
      assert.equal(verified.invitation.version, ORGANISATION_INVITATION_VERSION)
      assert.equal(verified.invitation.organisationName, ORGANISATION)
      assert.equal(verified.invitation.offering, OFFERING_AGE_OF_AI)
      assert.equal(verified.invitation.expiresAt, EXPIRY)
      assert.equal(verified.invitation.zoomRegistrationUrl, ZOOM_URL)
      assert.equal(EXPIRY * 1000, SPRING_ACCESS_EXPIRES_AT_MS)
      const url = organisationInvitationUrl("https://example.pati.test", token)
      assert.match(url, /^https:\/\/example\.pati\.test\/register\/ai\/organisation-user\//)
      assert.equal(url.includes(SECRET), false)
    })
  })

  it("rejects a tampered token, an expired token, a malformed token and the wrong offering", async () => {
    await withSecret(() => {
      const token = invitation()
      const tampered = `${token.slice(0, -1)}${token.endsWith("a") ? "b" : "a"}`
      const tamperedResult = verifyOrganisationInvitation(tampered, NOW)
      assert.equal(tamperedResult.ok, false)
      if (!tamperedResult.ok) assert.equal(tamperedResult.reason, "invalid-signature")

      const shortLived = invitation({
        expiresAt: dublinEndOfDayUnix("2027-03-01"),
      })
      const expired = verifyOrganisationInvitation(shortLived, Date.parse("2027-03-02T00:00:00.000Z"))
      assert.equal(expired.ok, false)
      if (!expired.ok) assert.equal(expired.reason, "expired")

      for (const malformed of ["", "not-a-token", "abc.", ".signature"]) {
        const result = verifyOrganisationInvitation(malformed, NOW)
        assert.equal(result.ok, false)
        if (!result.ok) assert.equal(result.reason, "malformed")
      }

      const wrongOffering = sealOrganisationInvitationPayload({
        v: ORGANISATION_INVITATION_VERSION,
        organisation: ORGANISATION,
        offering: OFFERING_TECH_SAVVY,
        exp: EXPIRY,
        zoomRegistrationUrl: ZOOM_URL,
      })
      const wrong = verifyOrganisationInvitation(wrongOffering, NOW)
      assert.equal(wrong.ok, false)
      if (!wrong.ok) assert.equal(wrong.reason, "wrong-offering")
      assert.equal(ORGANISATION_INVITATION_INVALID_MESSAGE.includes(ORGANISATION), false)
    })
  })

  it("accepts a zoom.us subdomain and rejects non-HTTPS, non-Zoom and join URLs", async () => {
    assert.equal(validateZoomRegistrationUrl(ZOOM_SUBDOMAIN_URL), ZOOM_SUBDOMAIN_URL)
    assert.equal(validateZoomRegistrationUrl("http://zoom.us/webinar/register/WN_example"), null)
    assert.equal(validateZoomRegistrationUrl("https://example.com/webinar/register/WN_example"), null)
    assert.equal(validateZoomRegistrationUrl("https://zoom.us.example.com/webinar/register/WN_example"), null)
    assert.equal(validateZoomRegistrationUrl("https://notzoom.us/webinar/register/WN_example"), null)
    assert.equal(validateZoomRegistrationUrl("https://zoom.us/j/123456789"), null)
    assert.equal(validateZoomRegistrationUrl("https://us06web.zoom.us/w/123456789"), null)
    await withSecret(() => {
      const token = invitation({ zoomRegistrationUrl: ZOOM_SUBDOMAIN_URL })
      const verified = verifyOrganisationInvitation(token, NOW)
      assert.equal(verified.ok, true)
      if (verified.ok) assert.equal(verified.invitation.zoomRegistrationUrl, ZOOM_SUBDOMAIN_URL)
    })
  })

  it("rejects checkout without a verified invitation and when the organisation name is altered", async () => {
    assert.equal(
      checkoutRequestSchema.safeParse({
        journey: "organisationUser",
        offering: OFFERING_AGE_OF_AI,
        firstName: "Alex",
        lastName: "Example",
        email: "employee@example.test",
        organisationName: ORGANISATION,
        termsAccepted: true,
      }).success,
      false
    )

    await withSecret(async () => {
      const token = invitation()
      let priceLookups = 0
      await assert.rejects(
        () =>
          prepareOrganisationParticipantCheckout(
            checkoutData(`${token}tampered`),
            async () => {
              priceLookups += 1
              return { active: true, currency: "eur", unit_amount: ORGANISATION_PARTICIPANT_UNIT_AMOUNT }
            },
            NOW
          ),
        /not valid or has expired/
      )
      assert.equal(priceLookups, 0)

      const previous = process.env.STRIPE_PRICE_AI_ORGANISATION_USER
      process.env.STRIPE_PRICE_AI_ORGANISATION_USER = "price_test_organisation_participant"
      try {
        await assert.rejects(
          () =>
            prepareOrganisationParticipantCheckout(
              checkoutData(token, "Another Example Ltd"),
              async () => ({ active: true, currency: "eur", unit_amount: ORGANISATION_PARTICIPANT_UNIT_AMOUNT }),
              NOW
            ),
          /not valid or has expired/
        )
      } finally {
        if (previous === undefined) delete process.env.STRIPE_PRICE_AI_ORGANISATION_USER
        else process.env.STRIPE_PRICE_AI_ORGANISATION_USER = previous
      }
    })
  })

  it("accepts a verified fictional invitation only when the Stripe Price is €24.95 and creates no payment", async () => {
    const previous = process.env.STRIPE_PRICE_AI_ORGANISATION_USER
    process.env.STRIPE_PRICE_AI_ORGANISATION_USER = "price_test_organisation_participant"
    try {
      await withSecret(async () => {
        const token = invitation()
        const prepared = await prepareOrganisationParticipantCheckout(
          checkoutData(token),
          async (priceId) => {
            assert.equal(priceId, "price_test_organisation_participant")
            return { active: true, currency: "eur", unit_amount: 2495 }
          },
          NOW
        )
        assert.equal(prepared.priceId, "price_test_organisation_participant")
        assert.equal("url" in prepared, false)
        assert.equal(prepared.metadata.organisationName, ORGANISATION)
        assert.equal(prepared.metadata.offering, OFFERING_AGE_OF_AI)
        assert.equal(prepared.metadata.journey, "organisationUser")
        assert.equal(prepared.metadata.invitationVersion, String(ORGANISATION_INVITATION_VERSION))
        assert.equal(prepared.metadata.zoomRegistrationUrl, ZOOM_URL)
        assert.equal(Object.hasOwn(prepared.metadata, "invitation"), false)
        assert.equal(Object.values(prepared.metadata).includes(token), false)
        assert.equal(Object.values(prepared.metadata).includes(SECRET), false)
        assert.match(prepared.cancelPath, /^\/register\/ai\/organisation-user\//)
        assert.equal(prepared.cancelPath.includes("/register/organisation-user/"), false)

        await assert.rejects(
          () =>
            prepareOrganisationParticipantCheckout(
              checkoutData(token),
              async () => ({ active: true, currency: "eur", unit_amount: 2496 }),
              NOW
            ),
          /not available from this environment yet/
        )
        await assert.rejects(
          () =>
            prepareOrganisationParticipantCheckout(
              checkoutData(token),
              async () => ({ active: false, currency: "eur", unit_amount: 2495 }),
              NOW
            ),
          /not available from this environment yet/
        )
        await assert.rejects(
          () =>
            prepareOrganisationParticipantCheckout(
              checkoutData(token),
              async () => ({ active: true, currency: "usd", unit_amount: 2495 }),
              NOW
            ),
          /not available from this environment yet/
        )
      })
    } finally {
      if (previous === undefined) delete process.env.STRIPE_PRICE_AI_ORGANISATION_USER
      else process.env.STRIPE_PRICE_AI_ORGANISATION_USER = previous
    }
  })

  it("states the participant entitlement and Zoom registration step without calling the tracking link a personal join link", () => {
    const metadata = {
      journey: "organisationUser",
      offering: OFFERING_AGE_OF_AI,
      organisationName: ORGANISATION,
      email: "employee@example.test",
      zoomRegistrationUrl: ZOOM_URL,
      invitationVersion: String(ORGANISATION_INVITATION_VERSION),
    }
    const email = formatPurchaserEmail(paidSession(metadata))
    assert.ok(email)
    assert.match(email.text, /€24\.95/)
    assert.match(email.text, /Autumn Parenting the Tech-Savvy Child recordings/)
    assert.match(email.text, /live Parenting in the Age of AI programme/)
    assert.match(email.text, /WEBINAR RECORDINGS – WEEKS 1, 2, 3 & 4/)
    assert.match(email.text, /available now/)
    assert.match(email.text, /Spring programme recordings, which will be supplied when available/)
    assert.match(email.text, /30 June 2027/)
    assert.match(email.text, /Register with Zoom using the link below/)
    assert.match(email.text, /Zoom will then email your personal joining link/)
    assert.equal(email.text.includes(ZOOM_URL), true)
    assert.equal(email.text.includes("This Zoom link is your personal join link"), false)
    assert.equal(email.to, "employee@example.test")

    const ops = formatOpsEmail(paidSession(metadata)).text
    assert.match(ops, new RegExp(`Verified organisation: ${ORGANISATION}`))
    assert.match(ops, new RegExp(`Zoom source-tracking registration link supplied: ${ZOOM_URL.replaceAll(".", "\\.")}`))

    const confirmation = confirmationCopy(paidSession(metadata))
    assert.match(confirmation.body, /Your payment has been received/)
    assert.match(confirmation.body, /confirmation email contains access to the Autumn Parenting the Tech-Savvy Child recordings/)
    assert.match(confirmation.body, /Spring recording information will be supplied when available/)
    assert.match(confirmation.body, /30 June 2027/)
    assert.match(confirmation.body, /Register with Zoom using the link below/)
    assert.match(confirmation.body, /personal joining link/)
    assert.equal(confirmation.body.includes(ZOOM_URL), true)
    assert.equal(confirmation.body.includes("WEBINAR RECORDINGS"), false)
    assert.equal(confirmation.body.includes("Passcode:"), false)
  })

  it("returns a cancelled organisation checkout to the same invitation and keeps the public route closed", () => {
    const token = "fictional.invitation"
    const retry = registrationCancelPath({
      journey: "organisationUser",
      offering: OFFERING_AGE_OF_AI,
      code: token,
    })
    assert.equal(retry, `/register/ai/organisation-user/${encodeURIComponent(token)}`)
    assert.equal(
      registrationCancelPath({ journey: "organisationUser", offering: OFFERING_AGE_OF_AI }),
      "/register/ai/organisation-user"
    )
    assert.equal(
      registrationCancelPath({ journey: "organisationUser", code: token }),
      "/register/ai/organisation-user"
    )
    assert.equal(retry.includes("/register/organisation-user"), false)

    const publicPage = readFileSync(
      new URL("../app/register/ai/organisation-user/page.tsx", import.meta.url),
      "utf8"
    )
    assert.equal(publicPage.includes("OrganisationUserForm"), false)
    assert.equal(publicPage.includes("Continue to payment"), false)
    assert.equal(publicPage.includes("WorkplaceAccessNotice"), true)
    const retiredPage = readFileSync(
      new URL("../app/register/organisation-user/page.tsx", import.meta.url),
      "utf8"
    )
    assert.equal(retiredPage.includes("OrganisationUserForm"), false)
    assert.equal(retiredPage.includes("Continue to payment"), false)
    assert.equal(
      ORGANISATION_INVITATION_INVALID_MESSAGE,
      "This organisation registration link is not valid or has expired. Please request the current link from your workplace or contact PATI."
    )
  })

  it("keeps independent-parent, school-parent and workplace prices unchanged", async () => {
    const previous = {
      parent: process.env.STRIPE_PRICE_AI_PARENT,
      schoolParent: process.env.STRIPE_PRICE_AI_SCHOOL_PARENT,
      school: process.env.STRIPE_PRICE_AI_SCHOOL,
      organisationUser: process.env.STRIPE_PRICE_AI_ORGANISATION_USER,
    }
    process.env.STRIPE_PRICE_AI_PARENT = "price_test_parent"
    process.env.STRIPE_PRICE_AI_SCHOOL_PARENT = "price_test_school_parent"
    process.env.STRIPE_PRICE_AI_SCHOOL = "price_test_school"
    process.env.STRIPE_PRICE_AI_ORGANISATION_USER = "price_test_organisation_participant"
    try {
      assert.equal(getPriceIdForJourney("parent", OFFERING_AGE_OF_AI), "price_test_parent")
      assert.equal(getPriceIdForJourney("schoolParent", OFFERING_AGE_OF_AI), "price_test_school_parent")
      assert.equal(getPriceIdForJourney("school", OFFERING_AGE_OF_AI), "price_test_school")
      assert.equal(
        getPriceIdForJourney("organisationUser", OFFERING_AGE_OF_AI),
        "price_test_organisation_participant"
      )
    } finally {
      for (const [key, value] of Object.entries(previous)) {
        const envKey =
          key === "parent"
            ? "STRIPE_PRICE_AI_PARENT"
            : key === "schoolParent"
              ? "STRIPE_PRICE_AI_SCHOOL_PARENT"
              : key === "school"
                ? "STRIPE_PRICE_AI_SCHOOL"
                : "STRIPE_PRICE_AI_ORGANISATION_USER"
        if (value === undefined) delete process.env[envKey]
        else process.env[envKey] = value
      }
    }

    assert.equal(ORGANISATION_PARTICIPANT_UNIT_AMOUNT, 2495)
    assert.equal(ORGANISATION_PARTICIPANT_PRICE_LABEL, "€24.95")
    assert.equal(MID_YEAR_SCHOOL_UNIT_AMOUNT, 19995)
    assert.equal(MID_YEAR_SCHOOL_PRICE_LABEL, "€199.95")
    const previousParentZoom = process.env.ZOOM_REGISTRATION_URL_AI_PARENT
    process.env.ZOOM_REGISTRATION_URL_AI_PARENT =
      "https://zoom.us/webinar/register/WN_fictionalIndependent?source=independent"
    const parent = formatPurchaserEmail(
      paidSession(
        {
          journey: "parent",
          offering: OFFERING_AGE_OF_AI,
          email: "parent@example.test",
          name: "Alex Example",
        },
        7995
      )
    )
    assert.ok(parent)
    assert.match(parent.text, /€79\.95/)
    if (previousParentZoom === undefined) delete process.env.ZOOM_REGISTRATION_URL_AI_PARENT
    else process.env.ZOOM_REGISTRATION_URL_AI_PARENT = previousParentZoom
    assert.equal(parent.text.includes("Register with Zoom using the link below"), false)
    assert.equal(
      checkoutRequestSchema.safeParse({
        journey: "parent",
        offering: OFFERING_AGE_OF_AI,
        name: "Alex Example",
        email: "parent@example.test",
        termsAccepted: true,
      }).success,
      true
    )
  })

  it("prints only a fictional invitation URL from the internal generator", async () => {
    const result = spawnSync(
      process.execPath,
      [
        "--experimental-strip-types",
        "scripts/create-organisation-invitation.ts",
        "--organisation",
        ORGANISATION,
        "--offering",
        OFFERING_AGE_OF_AI,
        "--expires",
        "2027-06-30",
        "--zoom-url",
        ZOOM_URL,
        "--origin",
        "https://example.pati.test",
      ],
      {
        cwd: fileURLToPath(new URL("..", import.meta.url)),
        env: { ...process.env, ORGANISATION_USER_LINK_SECRET: SECRET },
        encoding: "utf8",
      }
    )
    assert.equal(result.status, 0, result.stderr)
    assert.equal(result.stdout.includes(SECRET), false)
    assert.match(result.stdout, /^https:\/\/example\.pati\.test\/register\/ai\/organisation-user\/\S+\n$/)
    const token = decodeURIComponent(result.stdout.trim().split("/").pop() || "")
    await withSecret(() => {
      const verified = verifyOrganisationInvitation(token, Date.now())
      assert.equal(verified.ok, true)
      if (verified.ok) {
        assert.equal(verified.invitation.organisationName, ORGANISATION)
        assert.equal(verified.invitation.offering, OFFERING_AGE_OF_AI)
      }
    })
  })
})
