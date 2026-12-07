import { NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"
import {
  formatJanuaryTeacherAccessEmail,
  formatJanuaryTeacherOpsEmail,
} from "@/lib/emails"
import { readJanuaryZoomRegistrationUrl } from "@/lib/january-zoom-registration"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"
import { applyRegistrationEmailOverride } from "@/lib/registration-email"
import { teacherRegistrationSchema } from "@/lib/registration"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const aiTeacherRegistrationSchema = teacherRegistrationSchema.extend({
  offering: z.literal(OFFERING_AGE_OF_AI),
})

const submissions = new Map<string, number[]>()
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60 * 1000

function isRateLimited(ip: string) {
  const now = Date.now()
  const recent = (submissions.get(ip) || []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS
  )

  if (recent.length >= RATE_LIMIT) {
    submissions.set(ip, recent)
    return true
  }

  recent.push(now)
  submissions.set(ip, recent)
  return false
}

function getClientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  )
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>

    if (body.website) {
      return NextResponse.json({ received: true })
    }

    if (isRateLimited(getClientIp(request))) {
      return NextResponse.json(
        { error: "Too many attempts. Please try again later." },
        { status: 429 }
      )
    }

    const parsed = aiTeacherRegistrationSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form and try again." },
        { status: 400 }
      )
    }

    try {
      readJanuaryZoomRegistrationUrl("teacher")
    } catch {
      console.error("January teacher Zoom registration is not configured.")
      return NextResponse.json(
        { error: "Unable to complete registration. Please try again later." },
        { status: 503 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error(
        "January teacher registration email failed: RESEND_API_KEY is not configured."
      )
      return NextResponse.json(
        { error: "Unable to complete registration. Please try again later." },
        { status: 503 }
      )
    }

    const resend = new Resend(apiKey)
    const from = process.env.RESEND_FROM_EMAIL || "PATI <beth.t@example.com>"
    const accessEmail = formatJanuaryTeacherAccessEmail(parsed.data)
    const opsEmail = formatJanuaryTeacherOpsEmail(parsed.data)
    const operationsEmail = process.env.PATI_OPS_EMAIL

    const accessMessage = applyRegistrationEmailOverride({
      to: parsed.data.email,
      subject: accessEmail.subject,
      text: accessEmail.text,
    })

    const accessResult = await resend.emails.send({
      from,
      to: accessMessage.to,
      subject: accessMessage.subject,
      text: accessMessage.text,
    })

    if (accessResult.error) {
      throw accessResult.error
    }

    if (operationsEmail) {
      const opsMessage = applyRegistrationEmailOverride({
        to: operationsEmail,
        subject: opsEmail.subject,
        text: opsEmail.text,
      })

      const opsResult = await resend.emails.send({
        from,
        to: opsMessage.to,
        subject: opsMessage.subject,
        text: opsMessage.text,
      })

      if (opsResult.error) {
        throw opsResult.error
      }
    } else {
      console.error(
        "January teacher registration ops email was not sent: PATI_OPS_EMAIL is not configured."
      )
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("January teacher registration failed:", error)
    return NextResponse.json(
      { error: "Unable to complete registration. Please try again later." },
      { status: 500 }
    )
  }
}
