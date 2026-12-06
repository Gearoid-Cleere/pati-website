import {
  createOrganisationInvitation,
  dublinEndOfDayUnix,
  organisationInvitationUrl,
} from "../lib/organisation-user-link.ts"

function argument(name: string) {
  const index = process.argv.indexOf(name)
  const value = index === -1 ? undefined : process.argv[index + 1]
  if (!value || value.startsWith("--")) {
    throw new Error(`Missing ${name}.`)
  }
  return value
}

try {
  const token = createOrganisationInvitation({
    organisationName: argument("--organisation"),
    offering: argument("--offering"),
    expiresAt: dublinEndOfDayUnix(argument("--expires")),
    zoomRegistrationUrl: argument("--zoom-url"),
  })
  process.stdout.write(`${organisationInvitationUrl(argument("--origin"), token)}\n`)
} catch (error) {
  const message = error instanceof Error ? error.message : "Unable to create an organisation invitation."
  process.stderr.write(`${message}\n`)
  process.exit(1)
}
