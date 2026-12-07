import { validateZoomRegistrationUrl } from "./organisation-user-link.ts"

export class JanuaryZoomRegistrationError extends Error {
  constructor() {
    super("January Zoom registration is not configured.")
    this.name = "JanuaryZoomRegistrationError"
  }
}

const JANUARY_ZOOM_ENV = {
  parent: "ZOOM_REGISTRATION_URL_AI_PARENT",
  schoolParent: "ZOOM_REGISTRATION_URL_AI_SCHOOL_PARENT",
  teacher: "ZOOM_REGISTRATION_URL_AI_TEACHER",
} as const

export type JanuaryZoomJourney = keyof typeof JANUARY_ZOOM_ENV

export function januaryWebinarRegistrationUrl(value: string | undefined) {
  const validated = validateZoomRegistrationUrl(value ?? "")
  if (!validated) return null

  let url: URL
  try {
    url = new URL(validated)
  } catch {
    return null
  }

  if (!url.pathname.toLowerCase().includes("/webinar/register/")) {
    return null
  }

  return validated
}

export function readJanuaryZoomRegistrationUrl(journey: JanuaryZoomJourney) {
  const url = januaryWebinarRegistrationUrl(process.env[JANUARY_ZOOM_ENV[journey]])
  if (!url) {
    throw new JanuaryZoomRegistrationError()
  }
  return url
}
