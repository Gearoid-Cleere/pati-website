import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { describe, it } from "node:test"
import Stripe from "stripe"
import {
  EMAIL_SENT_VALUE,
  LEGACY_SCHOOL_PARENT_PAYMENT_LINK,
  LEGACY_SCHOOL_RENEWAL_PRICE,
  OPS_EMAIL_SENT_KEY,
  PURCHASER_EMAIL_SENT_KEY,
  deliverPaidRegistrationEmails,
  isPaidEmailEvent,
  isRecognisedPaidJourney,
  normaliseCheckoutSession,
  opsIdempotencyKey,
  purchaserIdempotencyKey,
  resolveOpsEmail,
  type DeliveryDependencies,
} from "./paid-registration-emails.ts"
import {
  JANUARY_ACCESS_NOTICE,
  decideProgrammeAccess,
  JANUARY_SCHOOL_INVOICE_ACKNOWLEDGEMENT,
  formatJanuarySchoolInvoiceRequestEmail,
  formatJanuaryTeacherAccessEmail,
  formatOpsEmail,
  formatPurchaserEmail,
  formatSchoolInvoiceRequestEmail,
  januarySchoolSuccessBody,
} from "./emails.ts"
import {
  OFFERING_AGE_OF_AI,
  OFFERING_ANNUAL_ACCESS,
  OFFERING_TECH_SAVVY,
  januaryRegistrationPaths,
} from "./programme-id.ts"
import { aiProgramme } from "./programmes.ts"
import {
  INDEPENDENT_PARENT_UNIT_AMOUNT,
  INVOICE_REQUEST_TYPE,
  JANUARY_SCHOOL_INVOICE_AMOUNT,
  SCHOOL_PARENT_UNIT_AMOUNT,
  aiSchoolInvoiceRequestSchema,
  checkoutRequestSchema,
  toStripeMetadata,
} from "./registration.ts"
import {
  JanuaryParticipantPriceError,
  MidYearSchoolPriceError,
  MissingOfferingPriceError,
  UnsupportedOfferingJourneyError,
  assertConfiguredJanuaryParticipantPrice,
  assertConfiguredMidYearSchoolPrice,
  getPriceIdForJourney,
  unavailableOfferingMessage,
} from "./stripe.ts"
import { applyRegistrationEmailOverride } from "./registration-email.ts"
import {
  confirmationCopy,
  stripePaymentReceiptNote,
} from "./registration-success.ts"
import { handleStripeWebhook } from "./stripe-webhook.ts"

function sessionFixture(
  overrides: Partial<Stripe.Checkout.Session> = {}
): Stripe.Checkout.Session {
  return {
    id: "cs_test_123",
    object: "checkout.session",
    payment_status: "paid",
    metadata: {
      journey: "parent",
      email: "parent@example.com",
    },
    customer_email: "parent@example.com",
    amount_total: 7995,
    currency: "eur",
    ...overrides,
  } as Stripe.Checkout.Session
}

function createDeps(initial: Stripe.Checkout.Session, options?: {
  sendOps?: DeliveryDependencies["sendOpsEmail"]
  sendPurchaser?: DeliveryDependencies["sendPurchaserEmail"]
  failMetadataUpdateOn?: "ops" | "purchaser" | "always"
  lineItems?: Stripe.LineItem[]
}) {
  const store: { session: Stripe.Checkout.Session } = {
    session: {
      ...initial,
      metadata: { ...(initial.metadata || {}) },
    },
  }

  const opsKeys: string[] = []
  const purchaserKeys: string[] = []
  let metadataUpdates = 0

  const deps: DeliveryDependencies = {
    retrieveSession: async () => ({
      ...store.session,
      metadata: { ...(store.session.metadata || {}) },
    }),
    listLineItems: async () => options?.lineItems || [],
    updateSessionMetadata: async (_id, metadata) => {
      metadataUpdates += 1
      const shouldFail =
        options?.failMetadataUpdateOn === "always" ||
        (options?.failMetadataUpdateOn === "ops" &&
          metadata[OPS_EMAIL_SENT_KEY] === EMAIL_SENT_VALUE &&
          metadata[PURCHASER_EMAIL_SENT_KEY] !== EMAIL_SENT_VALUE) ||
        (options?.failMetadataUpdateOn === "purchaser" &&
          metadata[PURCHASER_EMAIL_SENT_KEY] === EMAIL_SENT_VALUE)

      if (shouldFail) {
        throw new Error("metadata update failed")
      }

      store.session = {
        ...store.session,
        metadata: { ...metadata },
      }
    },
    sendOpsEmail:
      options?.sendOps ||
      (async (_session, key) => {
        opsKeys.push(key)
      }),
    sendPurchaserEmail:
      options?.sendPurchaser ||
      (async (_session, key) => {
        purchaserKeys.push(key)
      }),
  }

  return { deps, store, opsKeys, purchaserKeys, getMetadataUpdates: () => metadataUpdates }
}

describe("isPaidEmailEvent", () => {
  it("handles completed and delayed payment success events", () => {
    assert.equal(isPaidEmailEvent("checkout.session.completed"), true)
    assert.equal(isPaidEmailEvent("checkout.session.async_payment_succeeded"), true)
    assert.equal(isPaidEmailEvent("checkout.session.expired"), false)
  })
})

describe("resolveOpsEmail", () => {
  it("rejects missing or invalid PATI_OPS_EMAIL and trims a valid address", () => {
    assert.throws(() => resolveOpsEmail(undefined), /missing or invalid/)
    assert.throws(() => resolveOpsEmail(""), /missing or invalid/)
    assert.throws(() => resolveOpsEmail("  "), /missing or invalid/)
    assert.throws(() => resolveOpsEmail("not-an-email"), /missing or invalid/)
    assert.throws(() => resolveOpsEmail("ops@"), /missing or invalid/)
    assert.throws(() => resolveOpsEmail("schools@parentingandtechnologyinstitute.com extra"), /missing or invalid/)
    assert.equal(
      resolveOpsEmail("  schools@parentingandtechnologyinstitute.com  "),
      "schools@parentingandtechnologyinstitute.com"
    )
  })
})

describe("isRecognisedPaidJourney", () => {
  it("accepts the five paid PATI registration journeys", () => {
    assert.equal(isRecognisedPaidJourney(sessionFixture({ metadata: { journey: "parent" } })), true)
    assert.equal(isRecognisedPaidJourney(sessionFixture({ metadata: { journey: "school" } })), true)
    assert.equal(isRecognisedPaidJourney(sessionFixture({ metadata: { journey: "organisation" } })), true)
    assert.equal(isRecognisedPaidJourney(sessionFixture({ metadata: { journey: "schoolParent" } })), true)
    assert.equal(isRecognisedPaidJourney(sessionFixture({ metadata: { journey: "organisationUser" } })), true)
    assert.equal(isRecognisedPaidJourney(sessionFixture({ metadata: {} })), false)
    assert.equal(isRecognisedPaidJourney(sessionFixture({ metadata: { journey: "teacher" } })), false)
  })
})

describe("deliverPaidRegistrationEmails", () => {
  it("does not send email for unpaid checkout sessions", async () => {
    const { deps, opsKeys, purchaserKeys } = createDeps(
      sessionFixture({ payment_status: "unpaid" })
    )

    const result = await deliverPaidRegistrationEmails("cs_test_123", deps)

    assert.equal(result.skipped, true)
    assert.equal(result.incomplete, false)
    assert.equal(result.opsAttempted, false)
    assert.equal(result.purchaserAttempted, false)
    assert.deepEqual(opsKeys, [])
    assert.deepEqual(purchaserKeys, [])
  })

  it("sends both emails for a paid session and records independent metadata flags", async () => {
    const { deps, store, opsKeys, purchaserKeys } = createDeps(sessionFixture())

    const result = await deliverPaidRegistrationEmails("cs_test_123", deps)

    assert.equal(result.skipped, false)
    assert.equal(result.incomplete, false)
    assert.equal(store.session.metadata?.[OPS_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.equal(store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.deepEqual(opsKeys, [opsIdempotencyKey("cs_test_123")])
    assert.deepEqual(purchaserKeys, [purchaserIdempotencyKey("cs_test_123")])
  })

  it("does not resend on duplicate webhook delivery when metadata flags are set", async () => {
    const first = createDeps(sessionFixture())
    await deliverPaidRegistrationEmails("cs_test_123", first.deps)

    const second = createDeps(first.store.session)
    const result = await deliverPaidRegistrationEmails("cs_test_123", second.deps)

    assert.equal(result.incomplete, false)
    assert.equal(result.opsAttempted, false)
    assert.equal(result.purchaserAttempted, false)
    assert.deepEqual(second.opsKeys, [])
    assert.deepEqual(second.purchaserKeys, [])
  })

  it("retries only the failed purchaser email after a partial failure", async () => {
    let purchaserShouldFail = true
    const first = createDeps(sessionFixture(), {
      sendPurchaser: async () => {
        if (purchaserShouldFail) {
          throw new Error("resend purchaser failed")
        }
      },
    })

    const firstResult = await deliverPaidRegistrationEmails("cs_test_123", first.deps)

    assert.equal(firstResult.incomplete, true)
    assert.equal(first.store.session.metadata?.[OPS_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.notEqual(
      first.store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY],
      EMAIL_SENT_VALUE
    )

    purchaserShouldFail = false
    const retry = createDeps(first.store.session, {
      sendPurchaser: async (_session, key) => {
        retry.purchaserKeys.push(key)
      },
    })
    const retryResult = await deliverPaidRegistrationEmails("cs_test_123", retry.deps)

    assert.equal(retryResult.incomplete, false)
    assert.equal(retryResult.opsAttempted, false)
    assert.equal(retryResult.purchaserAttempted, true)
    assert.deepEqual(retry.opsKeys, [])
    assert.deepEqual(retry.purchaserKeys, [purchaserIdempotencyKey("cs_test_123")])
    assert.equal(retry.store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
  })

  it("sends emails on delayed payment success once the session is paid", async () => {
    const unpaid = createDeps(sessionFixture({ payment_status: "unpaid" }))
    const unpaidResult = await deliverPaidRegistrationEmails("cs_test_123", unpaid.deps)

    assert.equal(isPaidEmailEvent("checkout.session.async_payment_succeeded"), true)
    assert.equal(unpaidResult.skipped, true)
    assert.deepEqual(unpaid.opsKeys, [])
    assert.deepEqual(unpaid.purchaserKeys, [])

    const paid = createDeps(
      sessionFixture({
        ...unpaid.store.session,
        payment_status: "paid",
      })
    )
    const paidResult = await deliverPaidRegistrationEmails("cs_test_123", paid.deps)

    assert.equal(paidResult.skipped, false)
    assert.equal(paidResult.incomplete, false)
    assert.equal(paid.opsKeys.length, 1)
    assert.equal(paid.purchaserKeys.length, 1)
    assert.equal(paid.store.session.metadata?.[OPS_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.equal(
      paid.store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY],
      EMAIL_SENT_VALUE
    )
  })

  it("does not send while a delayed payment is still unpaid", async () => {
    const { deps, opsKeys, purchaserKeys } = createDeps(
      sessionFixture({ payment_status: "unpaid" })
    )

    const result = await deliverPaidRegistrationEmails("cs_test_123", deps)

    assert.equal(result.skipped, true)
    assert.deepEqual(opsKeys, [])
    assert.deepEqual(purchaserKeys, [])
  })

  it("treats a missing PATI_OPS_EMAIL as incomplete, still sends the purchaser email, and retries only ops", async () => {
    const first = createDeps(sessionFixture(), {
      sendOps: async () => {
        throw new Error("PATI_OPS_EMAIL is missing or invalid")
      },
    })

    const firstResult = await deliverPaidRegistrationEmails("cs_test_123", first.deps)

    assert.equal(firstResult.incomplete, true)
    assert.equal(firstResult.opsAttempted, true)
    assert.equal(firstResult.purchaserAttempted, true)
    assert.notEqual(first.store.session.metadata?.[OPS_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.equal(first.store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.deepEqual(first.purchaserKeys, [purchaserIdempotencyKey("cs_test_123")])

    const retry = createDeps(first.store.session)
    const retryResult = await deliverPaidRegistrationEmails("cs_test_123", retry.deps)

    assert.equal(retryResult.incomplete, false)
    assert.equal(retryResult.opsAttempted, true)
    assert.equal(retryResult.purchaserAttempted, false)
    assert.deepEqual(retry.opsKeys, [opsIdempotencyKey("cs_test_123")])
    assert.deepEqual(retry.purchaserKeys, [])
    assert.equal(retry.store.session.metadata?.[OPS_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.equal(retry.store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
  })

  it("treats a skipped ops notification as incomplete for a recognised paid journey", async () => {
    const { deps, store, purchaserKeys } = createDeps(sessionFixture(), {
      sendOps: async () => ({ skipped: true }),
    })

    const result = await deliverPaidRegistrationEmails("cs_test_123", deps)

    assert.equal(result.incomplete, true)
    assert.equal(result.opsAttempted, true)
    assert.equal(result.purchaserAttempted, true)
    assert.notEqual(store.session.metadata?.[OPS_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.equal(store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.deepEqual(purchaserKeys, [purchaserIdempotencyKey("cs_test_123")])
  })

  it("returns incomplete when metadata cannot be updated after a successful send", async () => {
    const { deps, store, opsKeys, purchaserKeys } = createDeps(sessionFixture(), {
      failMetadataUpdateOn: "always",
    })

    const result = await deliverPaidRegistrationEmails("cs_test_123", deps)

    assert.equal(result.incomplete, true)
    assert.equal(opsKeys.length, 1)
    assert.equal(purchaserKeys.length, 1)
    assert.notEqual(store.session.metadata?.[OPS_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
    assert.notEqual(store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)
  })
})

function paidSession(
  metadata: Record<string, string>,
  overrides: Partial<Stripe.Checkout.Session> = {}
) {
  return sessionFixture({
    metadata,
    ...overrides,
  })
}

describe("programme access emails", () => {
  it("keeps Autumn participant recordings for an explicit techSavvy payment", () => {
    for (const journey of ["parent", "schoolParent", "organisationUser"] as const) {
      const email = formatPurchaserEmail(
        paidSession({
          journey,
          programme: OFFERING_TECH_SAVVY,
          email: "parent@example.com",
          name: "Niamh",
          schoolName: "Scoil Mhuire",
          organisationName: "PATI Org",
        })
      )
      assert.ok(email)
      assert.match(email.text, /WEBINAR RECORDINGS/)
      assert.match(email.text, /29 SEPTEMBER/)
      assert.equal(email.text.includes(JANUARY_ACCESS_NOTICE), false)
    }
  })

  it("sends the shared Autumn recording lines in January parent and school-parent emails", () => {
    const previousParent = process.env.ZOOM_REGISTRATION_URL_AI_PARENT
    const previousSchoolParent = process.env.ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT
    process.env.ZOOM_REGISTRATION_URL_AI_PARENT =
      "https://zoom.us/webinar/register/WN_fictionalIndependent?source=independent"
    process.env.ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT =
      "https://us02web.zoom.us/webinar/register/WN_fictionalSchoolParent?utm_source=school"
    try {
    for (const journey of ["parent", "schoolParent"] as const) {
      const first = formatPurchaserEmail(
        paidSession({
          journey,
          programme: OFFERING_AGE_OF_AI,
          email: "parent@example.com",
          name: "Niamh",
          schoolName: "Example School",
          schoolEligibilityConfirmed: "true",
          organisationName: "Example Organisation",
        })
      )
      const second = formatPurchaserEmail(
        paidSession({
          journey,
          programme: OFFERING_AGE_OF_AI,
          email: "parent@example.com",
          name: "Niamh",
          schoolName: "Example School",
          schoolEligibilityConfirmed: "true",
          organisationName: "Example Organisation",
        })
      )
      assert.ok(first)
      assert.equal(first.text, second?.text)
      assert.match(first.text, /Thank you for registering for Parenting in the Age of AI/)
      assert.match(first.text, /WEBINAR RECORDINGS – WEEKS 1, 2, 3 & 4/)
      assert.match(first.text, /29 SEPTEMBER/)
      assert.match(first.text, /Passcode:/)
      assert.match(first.text, /available now/)
      assert.match(first.text, /four live Tuesday evenings/)
      assert.match(first.text, /Spring programme recordings, which will be supplied when available/)
      assert.match(first.text, /30 June 2027/)
      assert.match(first.text, /Register with Zoom for the four live evenings/)
      assert.match(first.text, /Complete Zoom registration once/)
      assert.match(first.text, /personal joining link for all four evenings/)
      assert.match(first.text, /Do not forward your personal Zoom joining link/)
      assert.equal(first.text.includes("Register with Zoom using the link below"), false)
      assert.equal(first.text.includes("School eligibility acknowledgement"), false)
      if (journey === "parent") {
        assert.match(first.text, /WN_fictionalIndependent/)
        assert.equal(first.text.includes("WN_fictionalSchoolParent"), false)
      } else {
        assert.match(first.text, /WN_fictionalSchoolParent/)
        assert.equal(first.text.includes("WN_fictionalIndependent"), false)
      }
    }
    } finally {
      if (previousParent === undefined) delete process.env.ZOOM_REGISTRATION_URL_AI_PARENT
      else process.env.ZOOM_REGISTRATION_URL_AI_PARENT = previousParent
      if (previousSchoolParent === undefined) delete process.env.ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT
      else process.env.ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT = previousSchoolParent
    }

    const schoolOps = formatOpsEmail(
      paidSession({
        journey: "schoolParent",
        programme: OFFERING_AGE_OF_AI,
        email: "parent@example.com",
        name: "Niamh",
        schoolName: "Example School",
        schoolEligibilityConfirmed: "true",
      })
    )
    assert.match(schoolOps.text, /School eligibility acknowledgement: confirmed/)
    assert.match(schoolOps.text, /recording links/)
  })

  it("does not send participant access when programme is missing or unknown", () => {
    const missing = formatPurchaserEmail(
      paidSession({ journey: "parent", email: "parent@example.com" })
    )
    const unknown = formatPurchaserEmail(
      paidSession({
        journey: "schoolParent",
        programme: "spring2027",
        email: "parent@example.com",
      })
    )
    const unexpected = formatPurchaserEmail(
      paidSession({
        journey: "organisation",
        programme: OFFERING_AGE_OF_AI,
        email: "org@example.com",
        organisationName: "PATI Org",
      })
    )

    assert.equal(missing, null)
    assert.equal(unknown, null)
    assert.equal(unexpected, null)
    assert.equal(decideProgrammeAccess(paidSession({ journey: "parent" })).action, "withhold")
    assert.equal(
      decideProgrammeAccess(
        paidSession({ journey: "parent", programme: "not-a-programme" })
      ).action,
      "withhold"
    )
  })

  it("maps legacy Stripe identifiers to the existing school and school-parent emails", async () => {
    const renewal = await normaliseCheckoutSession(
      paidSession(
        { email: "school@example.com", schoolName: "Scoil Mhuire" },
        { payment_link: null }
      ),
      async () =>
        [
          { price: { id: LEGACY_SCHOOL_RENEWAL_PRICE } },
        ] as Stripe.LineItem[]
    )
    assert.equal(renewal.metadata?.offering, OFFERING_ANNUAL_ACCESS)
    assert.equal(renewal.metadata?.programme, undefined)
    assert.equal(renewal.metadata?.journey, "school")
    const renewalEmail = formatPurchaserEmail(renewal)
    assert.ok(renewalEmail)
    assert.match(renewalEmail.text, /annual/)
    assert.match(renewalEmail.text, /€499\.95/)
    assert.equal(renewalEmail.text.includes("us06web.zoom.us"), false)

    const linkedParent = await normaliseCheckoutSession(
      paidSession(
        { email: "parent@example.com", name: "Niamh" },
        { payment_link: LEGACY_SCHOOL_PARENT_PAYMENT_LINK }
      ),
      async () => []
    )
    assert.equal(linkedParent.metadata?.offering, OFFERING_TECH_SAVVY)
    assert.equal(linkedParent.metadata?.journey, "schoolParent")
    const linkedEmail = formatPurchaserEmail(linkedParent)
    assert.ok(linkedEmail)
    assert.match(linkedEmail.text, /WEBINAR RECORDINGS/)
    assert.equal(linkedEmail.text.includes(JANUARY_ACCESS_NOTICE), false)
  })

  it("keeps the January teacher email free of Autumn access material", () => {
    const previous = process.env.ZOOM_REGISTRATION_URL_AI_TEACHER
    process.env.ZOOM_REGISTRATION_URL_AI_TEACHER =
      "https://zoom.us/webinar/register/WN_fictionalTeacher?source=staff"
    try {
      const email = formatJanuaryTeacherAccessEmail({
        firstName: "Aoife",
        schoolName: "Scoil Mhuire",
      })
      assert.equal(email.text.includes(JANUARY_ACCESS_NOTICE), true)
      assert.match(email.text, /WN_fictionalTeacher/)
      assert.equal(email.text.includes("us06web.zoom.us"), false)
      assert.equal(email.text.includes("Passcode:"), false)
      assert.equal(email.text.includes("29 SEPTEMBER"), false)
    } finally {
      if (previous === undefined) delete process.env.ZOOM_REGISTRATION_URL_AI_TEACHER
      else process.env.ZOOM_REGISTRATION_URL_AI_TEACHER = previous
    }
  })

  it("fails closed when a January Stripe price is missing", () => {
    const previous = process.env.STRIPE_PRICE_AI_PARENT
    delete process.env.STRIPE_PRICE_AI_PARENT
    assert.throws(
      () => getPriceIdForJourney("parent", OFFERING_AGE_OF_AI),
      MissingOfferingPriceError
    )
    if (previous === undefined) {
      delete process.env.STRIPE_PRICE_AI_PARENT
    } else {
      process.env.STRIPE_PRICE_AI_PARENT = previous
    }
  })

  it("records annual school and organisation registrations as annualAccess", async () => {
    await withPriceEnv(
      {
        STRIPE_PRICE_SCHOOL: "price_school",
        STRIPE_PRICE_ORGANISATION: "price_organisation",
      },
      async () => {
        const school = await normaliseCheckoutSession(
          paidSession(
            {
              email: "school@example.com",
              schoolName: "Scoil Mhuire",
              contactName: "Maeve",
            },
            { amount_total: 49995 }
          ),
          async () => lineItem("price_school")
        )
        assert.equal(school.metadata?.offering, OFFERING_ANNUAL_ACCESS)
        assert.equal(school.metadata?.journey, "school")
        const schoolEmail = formatPurchaserEmail(school)
        assert.ok(schoolEmail)
        assert.match(schoolEmail.text, /€499\.95/)
        assert.match(schoolEmail.text, /Parenting the Tech-Savvy Child/)
        assert.match(schoolEmail.text, /Parenting in the Age of AI/)
        assert.equal(schoolEmail.text.includes("us06web.zoom.us"), false)
        assert.match(formatOpsEmail(school).text, /Offering: annualAccess/)
        assert.match(formatOpsEmail(school).text, /Journey: school/)
        assert.equal(schoolEmail.text.includes("€199.95"), false)
        assert.equal(schoolEmail.text.includes("/register/ai/school"), false)
        assert.equal(formatOpsEmail(school).text.includes("€199.95"), false)
        assert.equal(
          /\/register\/ai\/school(?!-)/.test(formatOpsEmail(school).text),
          false
        )

        const organisation = await normaliseCheckoutSession(
          paidSession(
            {
              email: "org@example.com",
              organisationName: "PATI Org",
              contactName: "Cian",
            },
            { amount_total: 99995 }
          ),
          async () => lineItem("price_organisation")
        )
        assert.equal(organisation.metadata?.offering, OFFERING_ANNUAL_ACCESS)
        assert.equal(organisation.metadata?.journey, "organisation")
        const organisationEmail = formatPurchaserEmail(organisation)
        assert.ok(organisationEmail)
        assert.match(organisationEmail.text, /€999\.95/)
        assert.match(organisationEmail.text, /Parenting the Tech-Savvy Child/)
        assert.match(organisationEmail.text, /Parenting in the Age of AI/)
        assert.match(formatOpsEmail(organisation).text, /Offering: annualAccess/)

        const schoolCheckout = checkoutRequestSchema.parse({
          journey: "school",
          offering: OFFERING_ANNUAL_ACCESS,
          schoolName: "Scoil Mhuire",
          contactName: "Maeve",
          role: "Principal",
          email: "school@example.com",
          phone: "010000000",
          termsAccepted: true,
        })
        assert.equal(toStripeMetadata(schoolCheckout).offering, OFFERING_ANNUAL_ACCESS)
        assert.equal(getPriceIdForJourney("school", OFFERING_ANNUAL_ACCESS), "price_school")
        assert.equal(
          getPriceIdForJourney("organisation", OFFERING_ANNUAL_ACCESS),
          "price_organisation"
        )
      }
    )
  })

  it("infers an offering from each known Autumn price when metadata is missing", async () => {
    const cases = [
      {
        env: { STRIPE_PRICE_PARENT: "price_parent" },
        priceId: "price_parent",
        offering: OFFERING_TECH_SAVVY,
        journey: "parent",
        recordings: true,
      },
      {
        env: { STRIPE_PRICE_SCHOOL_PARENT: "price_school_parent" },
        priceId: "price_school_parent",
        offering: OFFERING_TECH_SAVVY,
        journey: "schoolParent",
        recordings: true,
      },
      {
        env: { STRIPE_PRICE_ORGANISATION_USER: "price_organisation_user" },
        priceId: "price_organisation_user",
        offering: OFFERING_TECH_SAVVY,
        journey: "organisationUser",
        recordings: true,
      },
      {
        env: { STRIPE_PRICE_SCHOOL: "price_school" },
        priceId: "price_school",
        offering: OFFERING_ANNUAL_ACCESS,
        journey: "school",
        recordings: false,
      },
      {
        env: { STRIPE_PRICE_ORGANISATION: "price_organisation" },
        priceId: "price_organisation",
        offering: OFFERING_ANNUAL_ACCESS,
        journey: "organisation",
        recordings: false,
      },
      {
        env: {},
        priceId: LEGACY_SCHOOL_RENEWAL_PRICE,
        offering: OFFERING_ANNUAL_ACCESS,
        journey: "school",
        recordings: false,
      },
    ] as const

    for (const item of cases) {
      await withPriceEnv(item.env, async () => {
        const session = await normaliseCheckoutSession(
          paidSession(
            { email: "buyer@example.com", name: "Niamh", schoolName: "Scoil Mhuire" },
            { amount_total: 1495, metadata: { email: "buyer@example.com" } }
          ),
          async () => lineItem(item.priceId)
        )
        assert.equal(session.metadata?.offering, item.offering)
        assert.equal(session.metadata?.journey, item.journey)
        const email = formatPurchaserEmail(session)
        assert.ok(email)
        assert.equal(email.text.includes("WEBINAR RECORDINGS"), item.recordings)
        assert.equal(email.text.includes(JANUARY_ACCESS_NOTICE), false)
      })
    }

    await withPriceEnv({}, async () => {
      const linkedParent = await normaliseCheckoutSession(
        paidSession(
          { email: "parent@example.com", name: "Niamh" },
          { amount_total: 1495, payment_link: LEGACY_SCHOOL_PARENT_PAYMENT_LINK }
        ),
        async () => []
      )
      assert.equal(linkedParent.metadata?.offering, OFFERING_TECH_SAVVY)
      assert.equal(linkedParent.metadata?.journey, "schoolParent")
      const email = formatPurchaserEmail(linkedParent)
      assert.ok(email)
      assert.match(email.text, /WEBINAR RECORDINGS/)
    })
  })

  it("does not infer an offering from an unknown price or from the amount paid", async () => {
    await withPriceEnv({ STRIPE_PRICE_SCHOOL: "price_school" }, async () => {
      const session = await normaliseCheckoutSession(
        paidSession(
          {
            journey: "school",
            programme: OFFERING_TECH_SAVVY,
            email: "school@example.com",
            schoolName: "Scoil Mhuire",
          },
          { amount_total: 49995 }
        ),
        async () => lineItem("price_unknown")
      )
      assert.equal(session.metadata?.offering, undefined)
      assert.equal(session.metadata?.submittedOffering, OFFERING_TECH_SAVVY)
      assert.equal(formatPurchaserEmail(session), null)
      assert.equal(decideProgrammeAccess(session).action, "withhold")
      const opsEmail = formatOpsEmail(session).text
      assert.match(opsEmail, /No programme-access email was sent/)
      assert.match(opsEmail, /^Offering: missing$/m)
      assert.equal(/^Offering: annualAccess$/m.test(opsEmail), false)
      assert.equal(/^Offering: techSavvy$/m.test(opsEmail), false)
    })
  })

  it("resolves a January price to ageOfAi2027 and includes the shared Autumn recordings", async () => {
    await withPriceEnv(
      {
        STRIPE_PRICE_AI_PARENT: "price_ai_parent",
        STRIPE_PRICE_PARENT: "price_parent",
      },
      async () => {
        const session = await normaliseCheckoutSession(
          paidSession(
            {
              journey: "parent",
              programme: OFFERING_TECH_SAVVY,
              email: "parent@example.com",
              name: "Niamh",
            },
            { amount_total: 7995 }
          ),
          async () => lineItem("price_ai_parent")
        )
        assert.equal(session.metadata?.offering, OFFERING_AGE_OF_AI)
        assert.equal(session.metadata?.submittedOffering, OFFERING_TECH_SAVVY)
        const previousZoom = process.env.ZOOM_REGISTRATION_URL_AI_PARENT
        process.env.ZOOM_REGISTRATION_URL_AI_PARENT =
          "https://zoom.us/webinar/register/WN_fictionalIndependent?source=independent"
        const email = formatPurchaserEmail(session)
        if (previousZoom === undefined) delete process.env.ZOOM_REGISTRATION_URL_AI_PARENT
        else process.env.ZOOM_REGISTRATION_URL_AI_PARENT = previousZoom
        assert.ok(email)
        assert.match(email.text, /Thank you for registering for Parenting in the Age of AI/)
        assert.match(email.text, /WEBINAR RECORDINGS – WEEKS 1, 2, 3 & 4/)
        assert.match(email.text, /30 June 2027/)
        assert.equal(email.text.includes("COMING IN JANUARY 2027"), false)

        const autumnPrice = await normaliseCheckoutSession(
          paidSession({
            journey: "parent",
            offering: OFFERING_AGE_OF_AI,
            email: "parent@example.com",
            name: "Niamh",
          }),
          async () => lineItem("price_parent")
        )
        assert.equal(autumnPrice.metadata?.offering, OFFERING_TECH_SAVVY)
        const autumnEmail = formatPurchaserEmail(autumnPrice)
        assert.ok(autumnEmail)
        assert.match(autumnEmail.text, /WEBINAR RECORDINGS/)
        assert.equal(autumnEmail.text.includes(JANUARY_ACCESS_NOTICE), false)
      }
    )

    await withPriceEnv(
      {
        STRIPE_PRICE_AI_PARENT: "price_shared",
        STRIPE_PRICE_PARENT: "price_shared",
      },
      async () => {
        const shared = await normaliseCheckoutSession(
          paidSession({
            journey: "parent",
            email: "parent@example.com",
            name: "Niamh",
          }),
          async () => lineItem("price_shared")
        )
        assert.equal(shared.metadata?.offering, undefined)
        assert.equal(formatPurchaserEmail(shared), null)
        assert.equal(decideProgrammeAccess(shared).action, "withhold")
      }
    )
  })

  it("rejects offering and journey combinations that are not permitted", () => {
    assert.equal(
      checkoutRequestSchema.safeParse({
        journey: "school",
        offering: OFFERING_TECH_SAVVY,
        schoolName: "Scoil Mhuire",
        contactName: "Maeve",
        role: "Principal",
        email: "school@example.com",
        phone: "010000000",
        termsAccepted: true,
      }).success,
      false
    )
    assert.equal(
      checkoutRequestSchema.safeParse({
        journey: "parent",
        offering: OFFERING_ANNUAL_ACCESS,
        name: "Niamh",
        email: "parent@example.com",
        termsAccepted: true,
      }).success,
      false
    )
    assert.equal(
      checkoutRequestSchema.safeParse({
        journey: "organisation",
        offering: OFFERING_AGE_OF_AI,
        organisationName: "PATI Org",
        contactName: "Cian",
        role: "Lead",
        email: "org@example.com",
        phone: "010000000",
        termsAccepted: true,
      }).success,
      false
    )
    assert.throws(
      () => getPriceIdForJourney("school", OFFERING_TECH_SAVVY),
      UnsupportedOfferingJourneyError
    )
    assert.throws(
      () => getPriceIdForJourney("parent", OFFERING_ANNUAL_ACCESS),
      UnsupportedOfferingJourneyError
    )
    assert.throws(
      () => getPriceIdForJourney("organisation", OFFERING_AGE_OF_AI),
      UnsupportedOfferingJourneyError
    )
    assert.equal(
      decideProgrammeAccess(
        paidSession({
          journey: "parent",
          offering: OFFERING_ANNUAL_ACCESS,
          email: "parent@example.com",
        })
      ).action,
      "withhold"
    )
    assert.equal(
      formatPurchaserEmail(
        paidSession({
          journey: "school",
          offering: OFFERING_TECH_SAVVY,
          email: "school@example.com",
          schoolName: "Scoil Mhuire",
        })
      ),
      null
    )
  })

  it("does not send a second programme email when the webhook is delivered twice", async () => {
    const previousZoom = process.env.ZOOM_REGISTRATION_URL_AI_PARENT
    process.env.ZOOM_REGISTRATION_URL_AI_PARENT =
      "https://zoom.us/webinar/register/WN_fictionalIndependent?source=independent"
    try {
    await withPriceEnv({ STRIPE_PRICE_AI_PARENT: "price_ai_parent" }, async () => {
      const texts: string[] = []
      const lineItems = lineItem("price_ai_parent")
      const first = createDeps(
        paidSession({
          journey: "parent",
          programme: OFFERING_TECH_SAVVY,
          email: "parent@example.com",
          name: "Niamh",
        }),
        {
          lineItems,
          sendPurchaser: async (session) => {
            const email = formatPurchaserEmail(session)
            assert.ok(email)
            texts.push(email.text)
          },
        }
      )

      await deliverPaidRegistrationEmails("cs_test_123", first.deps)
      assert.equal(texts.length, 1)
      assert.match(texts[0], /Thank you for registering for Parenting in the Age of AI/)
      assert.match(texts[0], /WEBINAR RECORDINGS – WEEKS 1, 2, 3 & 4/)
      assert.match(texts[0], /supplied when available/)
      assert.equal(first.store.session.metadata?.offering, OFFERING_AGE_OF_AI)
      assert.equal(first.store.session.metadata?.[PURCHASER_EMAIL_SENT_KEY], EMAIL_SENT_VALUE)

      const second = createDeps(first.store.session, {
        lineItems,
        sendPurchaser: async (session) => {
          const email = formatPurchaserEmail(session)
          assert.ok(email)
          texts.push(email.text)
        },
      })
      const result = await deliverPaidRegistrationEmails("cs_test_123", second.deps)

      assert.equal(result.purchaserAttempted, false)
      assert.equal(result.opsAttempted, false)
      assert.equal(texts.length, 1)
      assert.equal(second.store.session.metadata?.offering, OFFERING_AGE_OF_AI)
    })
    } finally {
      if (previousZoom === undefined) delete process.env.ZOOM_REGISTRATION_URL_AI_PARENT
      else process.env.ZOOM_REGISTRATION_URL_AI_PARENT = previousZoom
    }
  })

  it("sells January-only school access separately from annual school registration", async () => {
    const januarySchool = {
      journey: "school" as const,
      offering: OFFERING_AGE_OF_AI,
      schoolName: "Scoil Mhuire",
      contactName: "Maeve Brennan",
      role: "Principal",
      email: "school@example.com",
      phone: "010000000",
      county: "Cork",
      schoolRollNumber: "12345A",
      termsAccepted: true as const,
    }

    assert.equal(checkoutRequestSchema.safeParse(januarySchool).success, true)
    assert.equal(
      checkoutRequestSchema.safeParse({ ...januarySchool, schoolRollNumber: "" }).success,
      false
    )
    assert.equal(toStripeMetadata(checkoutRequestSchema.parse(januarySchool)).offering, OFFERING_AGE_OF_AI)
    assert.equal(toStripeMetadata(checkoutRequestSchema.parse(januarySchool)).journey, "school")
    assert.equal(januaryRegistrationPaths.school, "/register/ai/school")

    await withPriceEnv(
      {
        STRIPE_PRICE_AI_SCHOOL: "price_ai_school",
        STRIPE_PRICE_SCHOOL: "price_annual_school",
      },
      async () => {
        assert.equal(getPriceIdForJourney("school", OFFERING_AGE_OF_AI), "price_ai_school")
        assert.equal(getPriceIdForJourney("school", OFFERING_ANNUAL_ACCESS), "price_annual_school")
        assert.notEqual(
          getPriceIdForJourney("school", OFFERING_AGE_OF_AI),
          getPriceIdForJourney("school", OFFERING_ANNUAL_ACCESS)
        )

        const paid = await normaliseCheckoutSession(
          paidSession(
            {
              journey: "school",
              offering: OFFERING_ANNUAL_ACCESS,
              email: "school@example.com",
              schoolName: "Scoil Mhuire",
              contactName: "Maeve Brennan",
              county: "Cork",
              schoolRollNumber: "12345A",
            },
            {
              amount_total: 19995,
              customer_email: "school@example.com",
              payment_intent: "pi_january_school",
            }
          ),
          async () => lineItem("price_ai_school")
        )
        assert.equal(paid.metadata?.offering, OFFERING_AGE_OF_AI)
        assert.equal(paid.metadata?.journey, "school")
        assert.equal(paid.metadata?.submittedOffering, OFFERING_ANNUAL_ACCESS)

        const email = formatPurchaserEmail(paid)
        assert.ok(email)
        assert.match(email.text, /Thank you for registering Scoil Mhuire for the Mid-Year School Partnership/)
        assert.match(
          email.text,
          /Your €199\.95 registration enables your school to offer the live Spring series to its parent community/
        )
        assert.match(email.text, /Ready for an AI World/)
        assert.equal(email.text.includes("Raising AI-Ready Children"), false)
        assert.match(email.text, /Parents from your school can register individually for €14\.95/)
        assert.match(email.text, /Eligible teachers register free of charge/)
        assert.match(email.text, /\/register\/ai\/school-parent/)
        assert.match(email.text, /\/register\/ai\/teacher/)
        assert.match(email.text, /PATI will provide school communications materials/)
        assert.match(email.text, /Tuesday, 19 January 2027/)
        assert.match(email.text, /Tuesday, 26 January 2027/)
        assert.match(email.text, /Tuesday, 2 February 2027/)
        assert.match(email.text, /Tuesday, 9 February 2027/)
        assert.match(email.text, /Zoom access will be sent directly to registered participants/)
        assert.equal(email.text.includes("us06web.zoom.us"), false)
        assert.equal(email.text.includes("Passcode:"), false)
        assert.equal(email.text.includes("29 SEPTEMBER"), false)
        assert.equal(email.text.includes("Age of Technology"), false)
        assert.equal(email.text.includes("Parenting the Tech-Savvy Child"), false)
        assert.equal(email.text.toLowerCase().includes("annual"), false)

        const ops = formatOpsEmail(paid).text
        assert.match(ops, /Offering: ageOfAi2027/)
        assert.match(ops, /Journey: school/)
        assert.match(ops, /Amount: €199\.95/)
        assert.match(email.text, /€199\.95/)
        assert.equal(email.text.includes("€249.95"), false)
        assert.equal(ops.includes("€249.95"), false)
        assert.match(email.text, /Mid-Year School Partnership/)
        assert.match(email.text, /30 June 2027/)
        assert.match(email.text, /does not create an entitlement or obligation for Academic Year 2027\/28/)
        assert.match(ops, /School or organisation: Scoil Mhuire/)
        assert.match(ops, /School roll number: 12345A/)
        assert.match(ops, /County: Cork/)
        assert.match(ops, /Name: Maeve Brennan/)
        assert.match(ops, /Email: school@example.com/)
        assert.match(ops, /Stripe session: cs_test_123/)
        assert.match(ops, /Payment reference: pi_january_school/)
        assert.equal(ops.includes("WEBINAR RECORDINGS"), false)

        const annualPrice = await normaliseCheckoutSession(
          paidSession(
            {
              journey: "school",
              offering: OFFERING_AGE_OF_AI,
              email: "school@example.com",
              schoolName: "Scoil Mhuire",
              contactName: "Maeve Brennan",
            },
            { amount_total: 49995 }
          ),
          async () => lineItem("price_annual_school")
        )
        assert.equal(annualPrice.metadata?.offering, OFFERING_ANNUAL_ACCESS)
        const annualEmail = formatPurchaserEmail(annualPrice)
        assert.ok(annualEmail)
        assert.match(annualEmail.text, /€499\.95/)
        assert.equal(annualEmail.text.includes("€199.95"), false)

        const unknown = await normaliseCheckoutSession(
          paidSession(
            {
              journey: "school",
              offering: OFFERING_AGE_OF_AI,
              email: "school@example.com",
              schoolName: "Scoil Mhuire",
            },
            { amount_total: 19995 }
          ),
          async () => lineItem("price_unknown_school")
        )
        assert.equal(unknown.metadata?.offering, undefined)
        assert.equal(formatPurchaserEmail(unknown), null)
        assert.equal(decideProgrammeAccess(unknown).action, "withhold")
      }
    )

    const previous = process.env.STRIPE_PRICE_AI_SCHOOL
    delete process.env.STRIPE_PRICE_AI_SCHOOL
    try {
      assert.throws(
        () => getPriceIdForJourney("school", OFFERING_AGE_OF_AI),
        MissingOfferingPriceError
      )
      try {
        getPriceIdForJourney("school", OFFERING_AGE_OF_AI)
      } catch (error) {
        assert.ok(error instanceof MissingOfferingPriceError)
        assert.equal(
          unavailableOfferingMessage(error.journey),
          "School registration for Parenting in the Age of AI is not available yet."
        )
      }
    } finally {
      if (previous === undefined) {
        delete process.env.STRIPE_PRICE_AI_SCHOOL
      } else {
        process.env.STRIPE_PRICE_AI_SCHOOL = previous
      }
    }

    assert.match(januarySchoolSuccessBody("school@example.com"), /€199\.95/)
    assert.equal(januarySchoolSuccessBody("school@example.com").includes("€249.95"), false)
    assert.match(januarySchoolSuccessBody("school@example.com"), /Mid-Year School Partnership/)
    assert.equal(januarySchoolSuccessBody("school@example.com").includes("annual"), false)
    assert.match(
      januarySchoolSuccessBody("school@example.com"),
      /enables your school to offer the live Spring series/
    )
  })

  it("shows annual school and organisation success copy without private registration links", () => {
    const annualSchool = confirmationCopy(
      sessionFixture({
        customer_email: "school@example.com",
        metadata: {
          journey: "school",
          offering: OFFERING_ANNUAL_ACCESS,
          email: "school@example.com",
        },
      })
    )
    assert.equal(annualSchool.title, "Annual School Partnership received")
    assert.equal(
      annualSchool.body,
      [
        "Thank you. Your €499.95 Annual School Partnership with PATI has been received. It includes Parenting the Tech-Savvy Child and Parenting in the Age of AI.",
        "Parents at your school register once for €14.95 for both programme series during the 2026/27 academic year. Your annual school partnership includes Parenting the Tech-Savvy Child and Parenting in the Age of AI. PATI will provide the appropriate registration and access information for parents and eligible staff. Programme recordings included with your registration remain available until 30 June 2027. This partnership already includes the January programme, so the school should not purchase January School Programme Access separately.",
        "We will email confirmation to school@example.com.",
      ].join("\n\n")
    )
    assert.equal(annualSchool.body.includes("same link"), false)
    assert.equal(annualSchool.body.includes("/register/"), false)
    assert.equal(/https?:\/\//.test(annualSchool.body), false)

    const annualOrganisation = confirmationCopy(
      sessionFixture({
        customer_email: "org@example.com",
        metadata: {
          journey: "organisation",
          offering: OFFERING_ANNUAL_ACCESS,
          email: "org@example.com",
        },
      })
    )
    assert.equal(annualOrganisation.title, "Annual organisation registration received")
    assert.equal(
      annualOrganisation.body,
      [
        "Thank you. Your €999.95 annual organisation registration with PATI has been received. It includes Parenting the Tech-Savvy Child and Parenting in the Age of AI.",
        "PATI will provide your organisation-specific participant link separately. Participants register individually for €24.95.",
        "We will email confirmation to org@example.com.",
      ].join("\n\n")
    )
    assert.equal(annualOrganisation.body.includes("/register/"), false)
    assert.equal(/https?:\/\//.test(annualOrganisation.body), false)
    assert.equal(
      stripePaymentReceiptNote,
      "Stripe will also send a payment receipt to the email used at checkout."
    )

    const januarySchool = confirmationCopy(
      sessionFixture({
        customer_email: "school@example.com",
        metadata: {
          journey: "school",
          offering: OFFERING_AGE_OF_AI,
          email: "school@example.com",
        },
      })
    )
    assert.equal(januarySchool.title, "School registration received")
    assert.equal(januarySchool.body, januarySchoolSuccessBody("school@example.com"))

    const techSavvyParent = confirmationCopy(
      sessionFixture({
        metadata: {
          journey: "parent",
          offering: OFFERING_TECH_SAVVY,
          email: "parent@example.com",
        },
      })
    )
    assert.equal(techSavvyParent.title, "Registration received")
    assert.equal(techSavvyParent.body.includes("annual"), false)
    assert.equal(techSavvyParent.body.includes("Parenting in the Age of AI"), false)
  })

  it("describes the January parent entitlement without a Zoom registration URL", () => {
    for (const journey of ["parent", "schoolParent"] as const) {
      const confirmation = confirmationCopy(
        sessionFixture({
          customer_email: "parent@example.com",
          metadata: {
            journey,
            offering: OFFERING_AGE_OF_AI,
            email: "parent@example.com",
            schoolName: "Example School",
          },
        })
      )
      assert.equal(confirmation.title, "Registration received")
      assert.match(confirmation.body, /Your payment has been received/)
      assert.match(confirmation.body, /confirmation email contains the Autumn Parenting the Tech-Savvy Child recordings/)
      assert.match(confirmation.body, /Zoom registration link for the four live evenings/)
      assert.match(confirmation.body, /Spring recordings when available/)
      assert.match(confirmation.body, /30 June 2027/)
      assert.equal(confirmation.body.includes("https://"), false)
      assert.equal(confirmation.body.includes("zoom.us"), false)
      assert.equal(confirmation.body.includes("WEBINAR RECORDINGS"), false)
      assert.equal(confirmation.body.includes("Passcode:"), false)
    }
  })

  it("names module 8 Ready for an AI World and keeps its description", () => {
    const module8 = aiProgramme.modules[7]
    assert.equal(module8.title, "Ready for an AI World")
    assert.equal(
      module8.description,
      "Preparing children to thrive in a world shaped by artificial intelligence. Building confidence, resilience, creativity, emotional intelligence and the human skills that technology cannot replace."
    )
    assert.equal(
      aiProgramme.sessions[3].modules,
      "Future of Work and Ready for an AI World"
    )
    assert.equal(JSON.stringify(aiProgramme).includes("Raising AI-Ready Children"), false)
  })

  it("records a January school invoice request without granting paid access", () => {
    const request = {
      schoolName: "Scoil Mhuire",
      contactName: "Maeve Brennan",
      role: "Principal",
      email: "school@example.com",
      phone: "010000000",
      county: "Cork",
      estimatedParents: "40",
      schoolRollNumber: "12345A",
      invoicingOrganisation: "Cork ETB",
      invoiceEmail: "accounts@example.com",
      purchaseOrderReference: "PO-19",
      termsAccepted: true as const,
      offering: OFFERING_AGE_OF_AI,
      journey: "school" as const,
      amount: JANUARY_SCHOOL_INVOICE_AMOUNT,
      requestType: INVOICE_REQUEST_TYPE,
    }
    assert.equal(aiSchoolInvoiceRequestSchema.safeParse(request).success, true)
    assert.equal(
      aiSchoolInvoiceRequestSchema.safeParse({
        ...request,
        offering: OFFERING_ANNUAL_ACCESS,
      }).success,
      false
    )
    assert.equal(
      aiSchoolInvoiceRequestSchema.safeParse({ ...request, schoolRollNumber: "" }).success,
      false
    )

    const messages = formatJanuarySchoolInvoiceRequestEmail(request)
    assert.equal(messages.confirmation.text.includes(JANUARY_SCHOOL_INVOICE_ACKNOWLEDGEMENT), true)
    assert.equal(messages.confirmation.text.includes("WEBINAR RECORDINGS"), false)
    assert.equal(messages.confirmation.text.includes("Passcode:"), false)
    assert.equal(messages.confirmation.text.includes("Your payment of"), false)
    assert.equal(messages.confirmation.text.includes("/register/ai/school-parent"), false)
    assert.match(messages.operations.text, /Offering: ageOfAi2027/)
    assert.match(messages.operations.text, /Journey: school/)
    assert.equal(JANUARY_SCHOOL_INVOICE_AMOUNT, "€199.95")
    assert.equal(
      aiSchoolInvoiceRequestSchema.safeParse({ ...request, amount: "€249.95" }).success,
      false
    )
    assert.match(messages.operations.text, /Amount: €199\.95/)
    assert.match(messages.confirmation.text, /€199\.95/)
    assert.equal(messages.confirmation.text.includes("€249.95"), false)
    assert.equal(messages.operations.text.includes("€249.95"), false)
    assert.match(messages.operations.text, /Request type: invoice/)
    assert.match(messages.operations.text, /School: Scoil Mhuire/)
    assert.match(messages.operations.text, /School roll number: 12345A/)
    assert.match(messages.operations.text, /Cork ETB/)
    assert.match(messages.operations.text, /accounts@example.com/)
    assert.match(messages.operations.text, /\/register\/ai\/school-parent/)
    assert.match(messages.operations.text, /\/register\/ai\/teacher/)
    assert.match(messages.operations.text, /After payment is confirmed manually/)
    assert.equal(messages.operations.text.includes("€499.95"), false)

    const annual = formatSchoolInvoiceRequestEmail({
      schoolName: "Scoil Mhuire",
      contactName: "Maeve Brennan",
      role: "Principal",
      email: "school@example.com",
      phone: "010000000",
      county: "Cork",
      estimatedParents: "40",
      invoicingOrganisation: "Cork ETB",
      invoiceEmail: "accounts@example.com",
      purchaseOrderReference: "PO-19",
    })
    assert.match(annual.confirmation.text, /€499\.95/)
    assert.match(annual.operations.text, /Offering: annualAccess/)
    assert.equal(annual.confirmation.text.includes(JANUARY_SCHOOL_INVOICE_ACKNOWLEDGEMENT), false)
  })

  it("keeps a repeated January school webhook on the same confirmation", async () => {
    await withPriceEnv({ STRIPE_PRICE_AI_SCHOOL: "price_ai_school" }, async () => {
      const texts: string[] = []
      const lineItems = lineItem("price_ai_school")
      const first = createDeps(
        paidSession(
          {
            journey: "school",
            offering: OFFERING_AGE_OF_AI,
            email: "school@example.com",
            schoolName: "Scoil Mhuire",
            contactName: "Maeve Brennan",
            schoolRollNumber: "12345A",
            county: "Cork",
          },
          { amount_total: 19995 }
        ),
        {
          lineItems,
          sendPurchaser: async (session) => {
            const email = formatPurchaserEmail(session)
            assert.ok(email)
            texts.push(email.text)
          },
        }
      )

      await deliverPaidRegistrationEmails("cs_test_123", first.deps)
      const second = createDeps(first.store.session, {
        lineItems,
        sendPurchaser: async (session) => {
          const email = formatPurchaserEmail(session)
          assert.ok(email)
          texts.push(email.text)
        },
      })
      const result = await deliverPaidRegistrationEmails("cs_test_123", second.deps)

      assert.equal(result.purchaserAttempted, false)
      assert.equal(texts.length, 1)
      assert.match(texts[0], /€199\.95/)
      assert.equal(texts[0].includes("€249.95"), false)
      assert.equal(texts[0].includes("WEBINAR RECORDINGS"), false)
      assert.equal(second.store.session.metadata?.offering, OFFERING_AGE_OF_AI)
      assert.equal(second.store.session.metadata?.journey, "school")
    })
  })

  it("sells mid-year school access at €199.95 through the current school price", async () => {
    await withPriceEnv(
      {
        STRIPE_PRICE_AI_SCHOOL: "price_mid_year_current",
        STRIPE_PRICE_SCHOOL: "price_annual_school",
      },
      async () => {
        assert.equal(getPriceIdForJourney("school", OFFERING_AGE_OF_AI), "price_mid_year_current")
        assert.equal(getPriceIdForJourney("school", OFFERING_ANNUAL_ACCESS), "price_annual_school")

        const paid = await normaliseCheckoutSession(
          paidSession(
            {
              journey: "school",
              offering: OFFERING_AGE_OF_AI,
              email: "school@example.com",
              schoolName: "Scoil Mhuire",
            },
            { amount_total: 19995 }
          ),
          async () => lineItem("price_mid_year_current")
        )
        assert.equal(paid.metadata?.offering, OFFERING_AGE_OF_AI)
        assert.equal(paid.metadata?.journey, "school")
        assert.equal(paid.metadata?.offeringSource, "midYearSchoolPrice")
        const email = formatPurchaserEmail(paid)
        assert.ok(email)
        assert.match(email.text, /€199\.95/)
        assert.equal(email.text.includes("€249.95"), false)
        assert.match(formatOpsEmail(paid).text, /Amount: €199\.95/)

        await assertConfiguredMidYearSchoolPrice(
          async () => ({ active: true, currency: "eur", unit_amount: 19995 }),
          "price_mid_year_current"
        )
        await assert.rejects(
          () =>
            assertConfiguredMidYearSchoolPrice(
              async () => ({ active: true, currency: "eur", unit_amount: 24995 }),
              "price_mid_year_rejected"
            ),
          MidYearSchoolPriceError
        )
      }
    )

    const publicFiles = [
      "../app/register/ai/school/page.tsx",
      "../components/schools/options.tsx",
      "../components/schools/final-cta.tsx",
      "../components/schools/mid-year-action.tsx",
      "../components/register/school-form.tsx",
      "../lib/stripe.ts",
      "../lib/paid-registration-emails.ts",
      "../.env.example",
    ]
    for (const file of publicFiles) {
      const source = readFileSync(new URL(file, import.meta.url), "utf8")
      assert.equal(source.includes("249.95"), false, file)
      assert.equal(source.includes("24995"), false, file)
      assert.equal(source.includes("STRIPE_PRICE_AI_SCHOOL_PREVIOUS"), false, file)
    }
    const options = readFileSync(new URL("../components/schools/options.tsx", import.meta.url), "utf8")
    assert.equal(options.includes("€199.95"), true)
    assert.equal(options.includes("€499.95"), true)
    assert.equal(options.includes("€14.95"), true)
  })
})

const PRICE_ENV_KEYS = [
  "STRIPE_PRICE_PARENT",
  "STRIPE_PRICE_SCHOOL_PARENT",
  "STRIPE_PRICE_ORGANISATION_USER",
  "STRIPE_PRICE_SCHOOL",
  "STRIPE_PRICE_ORGANISATION",
  "STRIPE_PRICE_AI_PARENT",
  "STRIPE_PRICE_AI_SCHOOL",
  "STRIPE_PRICE_AI_SCHOOL_PARENT",
  "STRIPE_PRICE_AI_ORGANISATION_USER",
] as const

describe("January participant price validation", () => {
  async function expectRejection(
    price: { active?: boolean; currency?: string; unit_amount?: number } | "missing",
    unitAmount: number
  ) {
    await assert.rejects(
      () =>
        assertConfiguredJanuaryParticipantPrice(
          async () => {
            if (price === "missing") {
              throw new Error("fictional missing price")
            }
            return price
          },
          "price_test_january_participant",
          unitAmount
        ),
      (error: unknown) => {
        assert.ok(error instanceof JanuaryParticipantPriceError)
        assert.equal(error.message.includes("price_"), false)
        assert.equal(error.message.includes("price_test_january_participant"), false)
        return true
      }
    )
  }

  it("accepts an active EUR €79.95 price and rejects a wrong, inactive, foreign or missing price", async () => {
    await assertConfiguredJanuaryParticipantPrice(
      async () => ({ active: true, currency: "eur", unit_amount: INDEPENDENT_PARENT_UNIT_AMOUNT }),
      "price_test_parent",
      INDEPENDENT_PARENT_UNIT_AMOUNT
    )
    await expectRejection(
      { active: true, currency: "eur", unit_amount: 1495 },
      INDEPENDENT_PARENT_UNIT_AMOUNT
    )
    await expectRejection(
      { active: true, currency: "usd", unit_amount: INDEPENDENT_PARENT_UNIT_AMOUNT },
      INDEPENDENT_PARENT_UNIT_AMOUNT
    )
    await expectRejection(
      { active: false, currency: "eur", unit_amount: INDEPENDENT_PARENT_UNIT_AMOUNT },
      INDEPENDENT_PARENT_UNIT_AMOUNT
    )
    await expectRejection("missing", INDEPENDENT_PARENT_UNIT_AMOUNT)
  })

  it("accepts an active EUR €14.95 price and rejects a wrong, inactive, foreign or missing price", async () => {
    await assertConfiguredJanuaryParticipantPrice(
      async () => ({ active: true, currency: "eur", unit_amount: SCHOOL_PARENT_UNIT_AMOUNT }),
      "price_test_school_parent",
      SCHOOL_PARENT_UNIT_AMOUNT
    )
    await expectRejection(
      { active: true, currency: "eur", unit_amount: 7995 },
      SCHOOL_PARENT_UNIT_AMOUNT
    )
    await expectRejection(
      { active: true, currency: "gbp", unit_amount: SCHOOL_PARENT_UNIT_AMOUNT },
      SCHOOL_PARENT_UNIT_AMOUNT
    )
    await expectRejection(
      { active: false, currency: "eur", unit_amount: SCHOOL_PARENT_UNIT_AMOUNT },
      SCHOOL_PARENT_UNIT_AMOUNT
    )
    await expectRejection("missing", SCHOOL_PARENT_UNIT_AMOUNT)
  })

  it("checks the new January parent prices before creating Checkout and leaves historic recognition unchanged", () => {
    const route = readFileSync(new URL("../app/api/checkout/route.ts", import.meta.url), "utf8")
    const validationAt = route.indexOf("assertConfiguredJanuaryParticipantPrice")
    const createAt = route.indexOf("checkout.sessions.create")
    assert.ok(validationAt > 0)
    assert.ok(createAt > validationAt)
    const recognition = readFileSync(
      new URL("../lib/paid-registration-emails.ts", import.meta.url),
      "utf8"
    )
    assert.equal(recognition.includes("assertConfiguredJanuaryParticipantPrice"), false)
    const workplace = readFileSync(
      new URL("../lib/organisation-participant-checkout.ts", import.meta.url),
      "utf8"
    )
    assert.equal(workplace.includes("assertConfiguredOrganisationParticipantPrice"), true)
    assert.equal(workplace.includes("assertConfiguredJanuaryParticipantPrice"), false)
  })
})

describe("January school-parent acknowledgement", () => {
  const januarySchoolParent = {
    journey: "schoolParent" as const,
    offering: OFFERING_AGE_OF_AI,
    name: "Alex Example",
    email: "parent@example.test",
    schoolName: "Example School",
    schoolCounty: "Example County",
    termsAccepted: true as const,
  }

  it("rejects a missing or false acknowledgement and stores true as a simple metadata value", () => {
    assert.equal(
      checkoutRequestSchema.safeParse(januarySchoolParent).success,
      false
    )
    assert.equal(
      checkoutRequestSchema.safeParse({
        ...januarySchoolParent,
        schoolEligibilityConfirmed: false,
      }).success,
      false
    )
    const accepted = checkoutRequestSchema.parse({
      ...januarySchoolParent,
      schoolEligibilityConfirmed: true,
    })
    const metadata = toStripeMetadata(accepted)
    assert.equal(metadata.schoolEligibilityConfirmed, "true")
    assert.equal(metadata.schoolName, "Example School")
    assert.equal(metadata.schoolCounty, "Example County")
    assert.equal(
      Object.values(metadata).some((value) => value.includes("I confirm that my school")),
      false
    )
    assert.equal(
      checkoutRequestSchema.safeParse({
        journey: "schoolParent",
        offering: OFFERING_TECH_SAVVY,
        name: "Alex Example",
        email: "parent@example.test",
        schoolName: "Example School",
        termsAccepted: true,
      }).success,
      true
    )
    const form = readFileSync(
      new URL("../components/register/school-parent-form.tsx", import.meta.url),
      "utf8"
    )
    assert.equal(form.includes('name="schoolEligibilityConfirmed"'), true)
    assert.equal(form.includes("schoolEligibilityConfirmed"), true)
    assert.match(form, /name="schoolEligibilityConfirmed"[\s\S]*required/)
    assert.equal(form.includes("contact PATI"), true)
    assert.equal(form.includes("I confirm that my school is participating in PATI"), true)
    assert.equal(form.includes("have not already paid"), true)
    assert.equal(form.includes("€14.95"), true)
  })
})

describe("registration email override", () => {
  const overrideAddress = "preview-tests@example.com"
  const previousOverride = process.env.REGISTRATION_EMAIL_OVERRIDE_TO
  const previousVercelEnv = process.env.VERCEL_ENV

  function customerSession() {
    return sessionFixture({
      metadata: {
        journey: "parent",
        offering: OFFERING_TECH_SAVVY,
        email: "parent@example.com",
      },
    })
  }

  function restoreOverride() {
    if (previousOverride === undefined) {
      delete process.env.REGISTRATION_EMAIL_OVERRIDE_TO
    } else {
      process.env.REGISTRATION_EMAIL_OVERRIDE_TO = previousOverride
    }
    if (previousVercelEnv === undefined) {
      delete process.env.VERCEL_ENV
    } else {
      process.env.VERCEL_ENV = previousVercelEnv
    }
  }

  it("redirects the customer registration email and names the original recipient", () => {
    process.env.REGISTRATION_EMAIL_OVERRIDE_TO = overrideAddress
    try {
      const original = formatPurchaserEmail(customerSession())
      assert.ok(original)
      const delivered = applyRegistrationEmailOverride(original)

      assert.equal(delivered.to, overrideAddress)
      assert.notEqual(delivered.to, original.to)
      assert.equal(delivered.subject, `[PREVIEW TEST] ${original.subject}`)
      assert.match(delivered.text, /^This is a preview test email\./)
      assert.match(delivered.text, new RegExp(`Intended recipient: ${original.to}`))
      assert.equal(delivered.text.endsWith(original.text), true)
    } finally {
      restoreOverride()
    }
  })

  it("redirects the operations registration email and names the original recipient", () => {
    process.env.REGISTRATION_EMAIL_OVERRIDE_TO = overrideAddress
    try {
      const originalOps = formatOpsEmail(customerSession())
      const original = {
        to: "ops@example.com",
        subject: originalOps.subject,
        text: originalOps.text,
      }
      const delivered = applyRegistrationEmailOverride(original)

      assert.equal(delivered.to, overrideAddress)
      assert.notEqual(delivered.to, original.to)
      assert.equal(delivered.subject, `[PREVIEW TEST] ${original.subject}`)
      assert.match(delivered.text, /Intended recipient: ops@example.com/)
      assert.equal(delivered.text.includes("parent@example.com"), true)
      assert.equal(delivered.to.includes("parent@example.com"), false)
    } finally {
      restoreOverride()
    }
  })

  it("leaves registration emails unchanged when the override is absent", () => {
    delete process.env.VERCEL_ENV
    delete process.env.REGISTRATION_EMAIL_OVERRIDE_TO
    try {
      const original = formatPurchaserEmail(customerSession())
      assert.ok(original)
      const delivered = applyRegistrationEmailOverride(original)

      assert.equal(delivered, original)
      assert.equal(delivered.to, "parent@example.com")
      assert.equal(delivered.subject.startsWith("[PREVIEW TEST]"), false)
      assert.equal(delivered.text.includes("preview test email"), false)
    } finally {
      restoreOverride()
    }
  })

  it("redirects Preview purchaser and operations email only to the override", () => {
    process.env.VERCEL_ENV = "preview"
    process.env.REGISTRATION_EMAIL_OVERRIDE_TO = overrideAddress
    try {
      const purchaser = formatPurchaserEmail(customerSession())
      assert.ok(purchaser)
      const deliveredPurchaser = applyRegistrationEmailOverride(purchaser)
      const operations = applyRegistrationEmailOverride({
        to: "ops@example.com",
        subject: "Independent parent paid",
        text: "Operational notice",
      })

      assert.equal(deliveredPurchaser.to, overrideAddress)
      assert.equal(operations.to, overrideAddress)
      assert.equal(deliveredPurchaser.subject.startsWith("[PREVIEW TEST]"), true)
      assert.equal(operations.subject.startsWith("[PREVIEW TEST]"), true)
      assert.match(deliveredPurchaser.text, new RegExp(`Intended recipient: ${purchaser.to}`))
      assert.match(operations.text, /Intended recipient: ops@example.com/)
      assert.equal(deliveredPurchaser.to.includes("parent@example.com"), false)
      assert.equal(operations.to.includes("ops@example.com"), false)
    } finally {
      restoreOverride()
    }
  })

  it("blocks Preview email to normal recipients when the override is absent", () => {
    process.env.VERCEL_ENV = "preview"
    delete process.env.REGISTRATION_EMAIL_OVERRIDE_TO
    try {
      assert.throws(
        () =>
          applyRegistrationEmailOverride({
            to: "parent@example.com",
            subject: "Your Parenting in the Age of AI registration",
            text: "Fictional confirmation",
          }),
        (error: unknown) => {
          assert.ok(error instanceof Error)
          assert.equal(error.message.includes("parent@example.com"), false)
          assert.match(error.message, /Preview registration email was blocked/)
          return true
        }
      )
      assert.throws(
        () =>
          applyRegistrationEmailOverride({
            to: "ops@example.com",
            subject: "Independent parent paid",
            text: "Fictional operations notice",
          }),
        /Preview registration email was blocked/
      )
    } finally {
      restoreOverride()
    }
  })

  it("keeps Production recipients when the override is absent", () => {
    process.env.VERCEL_ENV = "production"
    delete process.env.REGISTRATION_EMAIL_OVERRIDE_TO
    try {
      const original = {
        to: "parent@example.com",
        subject: "Your Parenting in the Age of AI registration",
        text: "Fictional confirmation",
      }
      const delivered = applyRegistrationEmailOverride(original)
      assert.equal(delivered.to, original.to)
      assert.equal(delivered.subject, original.subject)
      assert.equal(delivered.subject.startsWith("[PREVIEW TEST]"), false)
    } finally {
      restoreOverride()
    }
  })
})

describe("stripe webhook configuration", () => {
  const secretKey = "sk_test_safety"
  const webhookSecret = "whsec_safety"

  function request(body: string, signature?: string) {
    return new Request("https://pati.example/api/webhooks/stripe", {
      method: "POST",
      headers: signature ? { "stripe-signature": signature } : undefined,
      body,
    })
  }

  it("returns 503 and does not create a Stripe client when the secret key is missing", async () => {
    let created = 0
    let delivered = 0
    const result = await handleStripeWebhook(request("{}"), {
      secretKey: undefined,
      webhookSecret,
      createStripe: () => {
        created += 1
        return new Stripe(secretKey)
      },
      deliver: async () => {
        delivered += 1
        return { incomplete: false }
      },
    })

    assert.equal(result.status, 503)
    assert.deepEqual(result.body, { error: "Webhook is not configured." })
    assert.equal(created, 0)
    assert.equal(delivered, 0)
    assert.equal(JSON.stringify(result.body).includes(secretKey), false)
    assert.equal(JSON.stringify(result.body).includes(webhookSecret), false)
  })

  it("returns 503 and does not create a Stripe client when the webhook secret is missing", async () => {
    let created = 0
    let delivered = 0
    const result = await handleStripeWebhook(request("{}", "t=1,v1=invalid"), {
      secretKey,
      webhookSecret: "  ",
      createStripe: () => {
        created += 1
        return new Stripe(secretKey)
      },
      deliver: async () => {
        delivered += 1
        return { incomplete: false }
      },
    })

    assert.equal(result.status, 503)
    assert.deepEqual(result.body, { error: "Webhook is not configured." })
    assert.equal(created, 0)
    assert.equal(delivered, 0)
  })

  it("rejects an invalid webhook signature before processing the event", async () => {
    let delivered = 0
    const result = await handleStripeWebhook(request("{}", "t=1,v1=invalid"), {
      secretKey,
      webhookSecret,
      createStripe: (key) => new Stripe(key),
      deliver: async () => {
        delivered += 1
        return { incomplete: false }
      },
    })

    assert.equal(result.status, 400)
    assert.deepEqual(result.body, { error: "Invalid signature." })
    assert.equal(delivered, 0)
    assert.equal(JSON.stringify(result.body).includes(webhookSecret), false)
  })

  it("does not send duplicate emails for a repeated valid event", async () => {
    const payload = JSON.stringify({
      id: "evt_safety_duplicate",
      object: "event",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_123",
          object: "checkout.session",
        },
      },
    })
    const signature = await new Stripe(secretKey).webhooks.generateTestHeaderStringAsync({
      payload,
      secret: webhookSecret,
    })
    const { deps, opsKeys, purchaserKeys } = createDeps(sessionFixture())
    const dependencies = {
      secretKey,
      webhookSecret,
      createStripe: (key: string) => new Stripe(key),
      deliver: (stripe: Stripe, sessionId: string) =>
        deliverPaidRegistrationEmails(sessionId, deps),
    }

    const first = await handleStripeWebhook(request(payload, signature), dependencies)
    const second = await handleStripeWebhook(request(payload, signature), dependencies)

    assert.equal(first.status, 200)
    assert.deepEqual(first.body, { received: true })
    assert.equal(second.status, 200)
    assert.deepEqual(second.body, { received: true })
    assert.deepEqual(opsKeys, [opsIdempotencyKey("cs_test_123")])
    assert.deepEqual(purchaserKeys, [purchaserIdempotencyKey("cs_test_123")])
  })
})

function lineItem(priceId: string) {
  return [{ price: { id: priceId } } as Stripe.LineItem]
}

async function withPriceEnv(
  values: Partial<Record<(typeof PRICE_ENV_KEYS)[number], string>>,
  run: () => Promise<void>
) {
  const previous = Object.fromEntries(
    PRICE_ENV_KEYS.map((key) => [key, process.env[key]])
  ) as Record<string, string | undefined>

  for (const key of PRICE_ENV_KEYS) {
    const value = values[key]
    if (value === undefined) {
      delete process.env[key]
    } else {
      process.env[key] = value
    }
  }

  try {
    await run()
  } finally {
    for (const key of PRICE_ENV_KEYS) {
      const value = previous[key]
      if (value === undefined) {
        delete process.env[key]
      } else {
        process.env[key] = value
      }
    }
  }
}
