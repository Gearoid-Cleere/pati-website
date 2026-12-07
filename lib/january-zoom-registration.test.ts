import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { describe, it } from "node:test"
import {
  formatJanuaryTeacherAccessEmail,
  formatOpsEmail,
  formatPurchaserEmail,
} from "./emails.ts"
import {
  JanuaryZoomRegistrationError,
  januaryWebinarRegistrationUrl,
  readJanuaryZoomRegistrationUrl,
} from "./january-zoom-registration.ts"
import { OFFERING_AGE_OF_AI, OFFERING_TECH_SAVVY } from "./programme-id.ts"
import { toStripeMetadata } from "./registration.ts"
import {
  PreviewRegistrationEmailBlockedError,
  applyRegistrationEmailOverride,
} from "./registration-email.ts"
import { confirmationCopy } from "./registration-success.ts"
import type Stripe from "stripe"

const INDEPENDENT_URL =
  "https://zoom.us/webinar/register/WN_fictionalIndependent?source=independent"
const SCHOOL_PARENT_URL =
  "https://us02web.zoom.us/webinar/register/WN_fictionalSchoolParent?utm_source=school"
const TEACHER_URL =
  "https://zoom.us/webinar/register/WN_fictionalTeacher?source=staff"
const WORKPLACE_URL = "https://zoom.us/webinar/register/WN_fictionalWorkplace?source=workplace"

const ENV_BY_JOURNEY = {
  parent: "ZOOM_REGISTRATION_URL_AI_PARENT",
  schoolParent: "ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT",
  teacher: "ZOOM_REGISTRATION_URL_AI_TEACHER",
} as const

function paidSession(
  metadata: Record<string, string>,
  amount = 7995
): Stripe.Checkout.Session {
  return {
    id: "cs_test_january_zoom",
    object: "checkout.session",
    amount_total: amount,
    currency: "eur",
    payment_status: "paid",
    status: "complete",
    customer_email: metadata.email,
    metadata,
  } as Stripe.Checkout.Session
}

function withZoomEnv(values: Record<string, string | undefined>, run: () => void) {
  const previous = Object.fromEntries(
    Object.keys(values).map((key) => [key, process.env[key]])
  )
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
  try {
    run()
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
}

describe("January Zoom registration URLs", () => {
  it("accepts a fictional webinar registration URL with a source-tracking query for each journey", () => {
    const configured = {
      parent: INDEPENDENT_URL,
      schoolParent: SCHOOL_PARENT_URL,
      teacher: TEACHER_URL,
    } as const

    for (const journey of ["parent", "schoolParent", "teacher"] as const) {
      assert.equal(januaryWebinarRegistrationUrl(configured[journey]), configured[journey])
      withZoomEnv({ [ENV_BY_JOURNEY[journey]]: configured[journey] }, () => {
        assert.equal(readJanuaryZoomRegistrationUrl(journey), configured[journey])
      })
    }
  })

  it("rejects missing, malformed, HTTP, non-Zoom and Zoom join URLs", () => {
    const rejected = [
      undefined,
      "",
      "not a url",
      "http://zoom.us/webinar/register/WN_fictionalIndependent",
      "https://example.com/webinar/register/WN_fictionalIndependent",
      "https://zoom.us.example/webinar/register/WN_fictionalIndependent",
      "https://notzoom.us/webinar/register/WN_fictionalIndependent",
      "https://zoom.us/j/123456789",
      "https://us06web.zoom.us/w/123456789",
      "https://zoom.us/wc/join/123456789",
      "https://zoom.us/s/123456789",
      "https://zoom.us/meeting/register/WN_fictionalIndependent?source=independent",
    ]

    for (const value of rejected) {
      assert.equal(januaryWebinarRegistrationUrl(value), null)
    }

    withZoomEnv(
      {
        ZOOM_REGISTRATION_URL_AI_PARENT: "https://zoom.us/j/example",
      },
      () => {
        assert.throws(
          () => readJanuaryZoomRegistrationUrl("parent"),
          (error: unknown) => {
            assert.ok(error instanceof JanuaryZoomRegistrationError)
            assert.equal(error.message.includes("zoom.us"), false)
            assert.equal(error.message.includes("example"), false)
            assert.equal(error.message.includes("ZOOM_"), false)
            return true
          }
        )
      }
    )
  })

  it("blocks January parent and school-parent checkout before a Checkout Session is created", () => {
    const route = readFileSync(new URL("../app/api/checkout/route.ts", import.meta.url), "utf8")
    const zoomAt = route.indexOf("readJanuaryZoomRegistrationUrl")
    const createAt = route.indexOf("checkout.sessions.create")
    const priceAt = route.indexOf("assertConfiguredJanuaryParticipantPrice")
    assert.ok(zoomAt > 0)
    assert.ok(priceAt > zoomAt)
    assert.ok(createAt > priceAt)
    assert.equal(route.includes("https://"), false)
    assert.match(
      route,
      /January Zoom registration is not configured\./
    )
    assert.match(
      route,
      /Payment for Parenting in the Age of AI is not available yet\. Please contact PATI\./
    )

    for (const journey of ["parent", "schoolParent"] as const) {
      withZoomEnv({ [ENV_BY_JOURNEY[journey]]: undefined }, () => {
        assert.throws(
          () => readJanuaryZoomRegistrationUrl(journey),
          JanuaryZoomRegistrationError
        )
      })
    }
  })

  it("blocks the January teacher registration before sending confirmation", () => {
    const route = readFileSync(
      new URL("../app/api/register/ai/teacher/route.ts", import.meta.url),
      "utf8"
    )
    const zoomAt = route.indexOf("readJanuaryZoomRegistrationUrl")
    const sendAt = route.indexOf("resend.emails.send")
    assert.ok(zoomAt > 0)
    assert.ok(sendAt > zoomAt)
    assert.equal(route.includes("https://"), false)
    assert.match(route, /Unable to complete registration\. Please try again later\./)

    withZoomEnv({ ZOOM_REGISTRATION_URL_AI_TEACHER: undefined }, () => {
      assert.throws(
        () => formatJanuaryTeacherAccessEmail({ firstName: "Aoife", schoolName: "Example School" }),
        (error: unknown) => {
          assert.ok(error instanceof JanuaryZoomRegistrationError)
          assert.equal(error.message.includes("zoom.us"), false)
          return true
        }
      )
    })
  })

  it("uses only the matching fictional registration URL in each January confirmation", () => {
    withZoomEnv(
      {
        ZOOM_REGISTRATION_URL_AI_PARENT: INDEPENDENT_URL,
        ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT: SCHOOL_PARENT_URL,
        ZOOM_REGISTRATION_URL_AI_TEACHER: TEACHER_URL,
      },
      () => {
        const independent = formatPurchaserEmail(
          paidSession({
            journey: "parent",
            offering: OFFERING_AGE_OF_AI,
            email: "parent@example.test",
            name: "Alex Example",
          })
        )
        assert.ok(independent)
        assert.equal(independent.text.includes(INDEPENDENT_URL), true)
        assert.equal(independent.text.includes(SCHOOL_PARENT_URL), false)
        assert.equal(independent.text.includes(TEACHER_URL), false)
        assert.match(independent.text, /WEBINAR RECORDINGS – WEEKS 1, 2, 3 & 4/)
        assert.match(independent.text, /Register with Zoom for the four live evenings/)
        assert.match(independent.text, /Complete Zoom registration once/)
        assert.match(independent.text, /30 June 2027/)

        const schoolParent = formatPurchaserEmail(
          paidSession(
            {
              journey: "schoolParent",
              offering: OFFERING_AGE_OF_AI,
              email: "parent@example.test",
              name: "Alex Example",
              schoolName: "Example School",
            },
            1495
          )
        )
        assert.ok(schoolParent)
        assert.equal(schoolParent.text.includes(SCHOOL_PARENT_URL), true)
        assert.equal(schoolParent.text.includes(INDEPENDENT_URL), false)
        assert.equal(schoolParent.text.includes(TEACHER_URL), false)
        assert.match(schoolParent.text, /WEBINAR RECORDINGS – WEEKS 1, 2, 3 & 4/)

        const teacher = formatJanuaryTeacherAccessEmail({
          firstName: "Aoife",
          schoolName: "Example School",
        })
        assert.equal(teacher.text.includes(TEACHER_URL), true)
        assert.equal(teacher.text.includes(INDEPENDENT_URL), false)
        assert.equal(teacher.text.includes(SCHOOL_PARENT_URL), false)
        assert.equal(teacher.text.includes("WEBINAR RECORDINGS"), false)
        assert.equal(teacher.text.includes("Passcode:"), false)
        assert.match(teacher.text, /Complete Zoom registration once/)

        const workplace = formatPurchaserEmail(
          paidSession(
            {
              journey: "organisationUser",
              offering: OFFERING_AGE_OF_AI,
              organisationName: "Northwind Example Ltd",
              email: "employee@example.test",
              zoomRegistrationUrl: WORKPLACE_URL,
            },
            2495
          )
        )
        assert.ok(workplace)
        assert.equal(workplace.text.includes(WORKPLACE_URL), true)
        assert.equal(workplace.text.includes(INDEPENDENT_URL), false)
        assert.equal(workplace.text.includes(SCHOOL_PARENT_URL), false)
        assert.equal(workplace.text.includes(TEACHER_URL), false)
        assert.match(workplace.text, /Register with Zoom using the link below/)
        assert.match(workplace.text, /WEBINAR RECORDINGS – WEEKS 1, 2, 3 & 4/)

        const ops = formatOpsEmail(
          paidSession({
            journey: "parent",
            offering: OFFERING_AGE_OF_AI,
            email: "parent@example.test",
            name: "Alex Example",
          })
        )
        assert.equal(ops.text.includes(INDEPENDENT_URL), false)
        assert.equal(ops.text.includes("zoom.us"), false)
      }
    )
  })

  it("fails a paid January email instead of sending it without a registration link", () => {
    withZoomEnv({ ZOOM_REGISTRATION_URL_AI_PARENT: "https://example.com/register" }, () => {
      assert.throws(
        () =>
          formatPurchaserEmail(
            paidSession({
              journey: "parent",
              offering: OFFERING_AGE_OF_AI,
              email: "parent@example.test",
              name: "Alex Example",
            })
          ),
        (error: unknown) => {
          assert.ok(error instanceof JanuaryZoomRegistrationError)
          assert.equal(error.message.includes("example.com"), false)
          return true
        }
      )
    })
  })

  it("keeps Zoom registration URLs out of Stripe metadata and public success copy", () => {
    const metadata = toStripeMetadata({
      journey: "parent",
      offering: OFFERING_AGE_OF_AI,
      name: "Alex Example",
      email: "parent@example.test",
      termsAccepted: true,
    })
    assert.equal(JSON.stringify(metadata).includes("zoom.us"), false)
    assert.equal(JSON.stringify(metadata).includes("ZOOM_"), false)

    for (const journey of ["parent", "schoolParent"] as const) {
      const confirmation = confirmationCopy(
        paidSession({
          journey,
          offering: OFFERING_AGE_OF_AI,
          email: "parent@example.test",
        })
      )
      assert.match(confirmation.body, /Zoom registration link for the four live evenings/)
      assert.equal(confirmation.body.includes("zoom.us"), false)
      assert.equal(confirmation.body.includes("Passcode"), false)
    }

    const teacherForm = readFileSync(
      new URL("../components/register/teacher-form.tsx", import.meta.url),
      "utf8"
    )
    assert.match(teacherForm, /confirmation email contains the Zoom registration link/)
    assert.equal(teacherForm.includes("zoom.us"), false)
    assert.equal(teacherForm.includes("Passcode"), false)
  })

  it("leaves historic Autumn recognition unchanged", () => {
    withZoomEnv(
      {
        ZOOM_REGISTRATION_URL_AI_PARENT: undefined,
        ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT: undefined,
        ZOOM_REGISTRATION_URL_AI_TEACHER: undefined,
      },
      () => {
        const email = formatPurchaserEmail(
          paidSession({
            journey: "parent",
            programme: OFFERING_TECH_SAVVY,
            email: "parent@example.test",
            name: "Alex Example",
          })
        )
        assert.ok(email)
        assert.match(email.text, /WEBINAR RECORDINGS/)
        assert.equal(email.text.includes("WN_fictional"), false)
        assert.equal(email.text.includes("Register with Zoom for the four live evenings"), false)
      }
    )
  })

  it("keeps Preview registration email safety", () => {
    withZoomEnv(
      {
        VERCEL_ENV: "preview",
        REGISTRATION_EMAIL_OVERRIDE_TO: undefined,
      },
      () => {
        assert.throws(
          () =>
            applyRegistrationEmailOverride({
              to: "parent@example.test",
              subject: "Your Parenting in the Age of AI registration",
              text: "Example confirmation",
            }),
          PreviewRegistrationEmailBlockedError
        )
      }
    )

    withZoomEnv(
      {
        VERCEL_ENV: "preview",
        REGISTRATION_EMAIL_OVERRIDE_TO: "preview@example.test",
      },
      () => {
        const message = applyRegistrationEmailOverride({
          to: "parent@example.test",
          subject: "Your Parenting in the Age of AI registration",
          text: "Example confirmation",
        })
        assert.equal(message.to, "preview@example.test")
        assert.equal(message.to.includes("parent@example.test"), false)
      }
    )

    withZoomEnv(
      {
        VERCEL_ENV: "production",
        REGISTRATION_EMAIL_OVERRIDE_TO: undefined,
      },
      () => {
        const message = applyRegistrationEmailOverride({
          to: "parent@example.test",
          subject: "Your Parenting in the Age of AI registration",
          text: "Example confirmation",
        })
        assert.equal(message.to, "parent@example.test")
      }
    )
  })

  it("does not place real Zoom values in the new fixtures or public placeholders", () => {
    const example = readFileSync(new URL("../.env.example", import.meta.url), "utf8")
    assert.match(example, /^ZOOM_REGISTRATION_URL_AI_PARENT=$/m)
    assert.match(example, /^ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT=$/m)
    assert.match(example, /^ZOOM_REGISTRATION_URL_AI_TEACHER=$/m)
    assert.equal(example.includes("NEXT_PUBLIC_ZOOM"), false)

    const watched = [
      new URL("../.env.example", import.meta.url),
      new URL("../components/register/teacher-form.tsx", import.meta.url),
      new URL("../lib/january-zoom-registration.ts", import.meta.url),
      new URL("../docs/PATI_DESIGN_PRINCIPLES.md", import.meta.url),
      new URL("../docs/PATI_WEBSITE_BENCHMARK.md", import.meta.url),
    ]
    for (const file of watched) {
      const source = readFileSync(file, "utf8")
      assert.equal(source.includes("Passcode:"), false)
      assert.equal(source.includes("/j/"), false)
      assert.equal(source.includes("pwd="), false)
    }
  })
})
