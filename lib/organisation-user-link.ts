import { createHmac, timingSafeEqual } from "node:crypto"
import { OFFERING_AGE_OF_AI } from "./programme-id.ts"
import { SPRING_ACCESS_EXPIRES_AT_MS } from "./registration.ts"

export const ORGANISATION_INVITATION_VERSION = 2

/** End of 30 June 2027 is the latest permitted Spring invitation expiry. */
export const ORGANISATION_INVITATION_INVALID_MESSAGE =
  "This organisation registration link is not valid or has expired. Please request the current link from your workplace or contact PATI."

const ZOOM_REGISTRATION_URL_MAX_LENGTH = 500

export type OrganisationInvitation = {
  version: number
  organisationName: string
  offering: typeof OFFERING_AGE_OF_AI
  expiresAt: number
  zoomRegistrationUrl: string
}

export type OrganisationInvitationFailure =
  | "malformed"
  | "invalid-signature"
  | "expired"
  | "wrong-offering"
  | "invalid-expiry"
  | "invalid-zoom-url"
  | "invalid-organisation"

export type OrganisationInvitationResult =
  | { ok: true; invitation: OrganisationInvitation }
  | { ok: false; reason: OrganisationInvitationFailure }

type InvitationPayload = {
  v: number
  organisation: string
  offering: string
  exp: number
  zoomRegistrationUrl: string
}

export type OrganisationInvitationInput = {
  organisationName: string
  offering: string
  expiresAt: number
  zoomRegistrationUrl: string
  nowMs?: number
}

function linkSecret() {
  const secret = process.env.ORGANISATION_USER_LINK_SECRET
  return secret ? secret : null
}

function requireLinkSecret() {
  const secret = linkSecret()
  if (!secret) {
    throw new Error("ORGANISATION_USER_LINK_SECRET is not configured")
  }
  return secret
}

function signBody(body: string, secret: string) {
  return createHmac("sha256", secret).update(body).digest("base64url")
}

function signaturesMatch(provided: string, expected: string) {
  const providedBuffer = Buffer.from(provided)
  const expectedBuffer = Buffer.from(expected)

  if (providedBuffer.length !== expectedBuffer.length) {
    return false
  }

  return timingSafeEqual(providedBuffer, expectedBuffer)
}

function lastSunday(year: number, monthIndex: number) {
  const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0))
  return lastDay.getUTCDate() - lastDay.getUTCDay()
}

export function isDublinSummerTime(year: number, month: number, day: number) {
  if (month < 3 || month > 10) {
    return false
  }
  if (month > 3 && month < 10) {
    return true
  }
  const sunday = lastSunday(year, month - 1)
  if (month === 3) {
    return day >= sunday
  }
  return day < sunday
}

export function dublinEndOfDayUnix(isoDate: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  if (!match) {
    throw new Error("Expiry must be a calendar date in YYYY-MM-DD form.")
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const probe = new Date(Date.UTC(year, month - 1, day))
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    throw new Error("Expiry must be a real calendar date.")
  }

  const offsetHours = isDublinSummerTime(year, month, day) ? 1 : 0
  return Math.floor(Date.UTC(year, month - 1, day, 23, 59, 59) / 1000) - offsetHours * 3600
}

export function validateZoomRegistrationUrl(value: string) {
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > ZOOM_REGISTRATION_URL_MAX_LENGTH) {
    return null
  }

  let url: URL
  try {
    url = new URL(trimmed)
  } catch {
    return null
  }

  if (url.protocol !== "https:" || url.username || url.password) {
    return null
  }

  const host = url.hostname.toLowerCase()
  if (host !== "zoom.us" && !host.endsWith(".zoom.us")) {
    return null
  }

  const path = url.pathname.toLowerCase()
  const isRegistration =
    path.includes("/webinar/register/") || path.includes("/meeting/register/")
  const isJoinPath = /\/(j|s|w|wc|join)(\/|$)/.test(path)
  if (!isRegistration || isJoinPath) {
    return null
  }

  return trimmed
}

function cleanOrganisationName(value: string) {
  const name = value.trim()
  if (!name || name.length > 200 || /[\u0000-\u001F\u007F]/.test(name)) {
    return null
  }
  return name
}

export function sealOrganisationInvitationPayload(payload: InvitationPayload) {
  const secret = requireLinkSecret()
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")
  return `${body}.${signBody(body, secret)}`
}

export function createOrganisationInvitation(input: OrganisationInvitationInput) {
  const organisation = cleanOrganisationName(input.organisationName)
  const zoomRegistrationUrl = validateZoomRegistrationUrl(input.zoomRegistrationUrl)
  const nowMs = input.nowMs ?? Date.now()

  if (!organisation) {
    throw new Error("Organisation name is required to create a registration invitation.")
  }
  if (input.offering !== OFFERING_AGE_OF_AI) {
    throw new Error("This invitation can only permit the Spring organisation participant offering.")
  }
  if (!zoomRegistrationUrl) {
    throw new Error("A Zoom source-tracking registration URL on zoom.us is required.")
  }
  if (!Number.isInteger(input.expiresAt)) {
    throw new Error("Expiry must be a whole number of seconds.")
  }
  if (input.expiresAt * 1000 <= nowMs) {
    throw new Error("Expiry must be in the future.")
  }
  if (input.expiresAt * 1000 > SPRING_ACCESS_EXPIRES_AT_MS) {
    throw new Error("A Spring invitation cannot expire after 30 June 2027.")
  }

  return sealOrganisationInvitationPayload({
    v: ORGANISATION_INVITATION_VERSION,
    organisation,
    offering: input.offering,
    exp: input.expiresAt,
    zoomRegistrationUrl,
  })
}

export function verifyOrganisationInvitation(
  token: string,
  nowMs = Date.now()
): OrganisationInvitationResult {
  const secret = linkSecret()
  if (!secret) {
    return { ok: false, reason: "malformed" }
  }

  const trimmed = token.trim()
  const separator = trimmed.lastIndexOf(".")
  if (separator <= 0 || separator === trimmed.length - 1) {
    return { ok: false, reason: "malformed" }
  }

  const body = trimmed.slice(0, separator)
  const signature = trimmed.slice(separator + 1)
  if (!signaturesMatch(signature, signBody(body, secret))) {
    return { ok: false, reason: "invalid-signature" }
  }

  let payload: InvitationPayload
  try {
    payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as InvitationPayload
  } catch {
    return { ok: false, reason: "malformed" }
  }

  if (payload.v !== ORGANISATION_INVITATION_VERSION) {
    return { ok: false, reason: "malformed" }
  }

  const organisationName = cleanOrganisationName(
    typeof payload.organisation === "string" ? payload.organisation : ""
  )
  if (!organisationName) {
    return { ok: false, reason: "invalid-organisation" }
  }

  if (payload.offering !== OFFERING_AGE_OF_AI) {
    return { ok: false, reason: "wrong-offering" }
  }

  if (!Number.isInteger(payload.exp)) {
    return { ok: false, reason: "invalid-expiry" }
  }
  if (payload.exp * 1000 <= nowMs) {
    return { ok: false, reason: "expired" }
  }
  if (payload.exp * 1000 > SPRING_ACCESS_EXPIRES_AT_MS) {
    return { ok: false, reason: "invalid-expiry" }
  }

  const zoomRegistrationUrl = validateZoomRegistrationUrl(
    typeof payload.zoomRegistrationUrl === "string" ? payload.zoomRegistrationUrl : ""
  )
  if (!zoomRegistrationUrl) {
    return { ok: false, reason: "invalid-zoom-url" }
  }

  return {
    ok: true,
    invitation: {
      version: payload.v,
      organisationName,
      offering: OFFERING_AGE_OF_AI,
      expiresAt: payload.exp,
      zoomRegistrationUrl,
    },
  }
}

export function organisationParticipantRegistrationPath(token: string) {
  return `/register/ai/organisation-user/${encodeURIComponent(token)}`
}

export function organisationInvitationUrl(origin: string, token: string) {
  const base = origin.trim().replace(/\/$/, "")
  if (!base) {
    throw new Error("A site origin is required.")
  }
  return `${base}${organisationParticipantRegistrationPath(token)}`
}

export function registrationCancelPath(input: {
  journey?: string | null
  offering?: string | null
  code?: string | null
}) {
  const journey = input.journey || ""
  const offering = input.offering || ""
  const code = input.code || ""

  if (journey === "organisationUser") {
    if (offering === OFFERING_AGE_OF_AI && code) {
      return organisationParticipantRegistrationPath(code)
    }
    return "/register/ai/organisation-user"
  }

  if (offering === OFFERING_AGE_OF_AI) {
    if (journey === "parent") return "/register/ai/parent"
    if (journey === "school") return "/register/ai/school"
    if (journey === "schoolParent") return "/register/ai/school-parent"
  }

  if (journey === "parent") return "/register/parent"
  if (journey === "school") return "/register/school"
  if (journey === "organisation") return "/register/organisation"
  if (journey === "schoolParent") return "/register/school-parent"
  return "/#access"
}
