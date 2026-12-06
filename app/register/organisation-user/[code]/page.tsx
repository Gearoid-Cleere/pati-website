import { redirect } from "next/navigation"
import { OrganisationUserInvalidLink } from "@/components/register/organisation-user-invalid"
import {
  organisationParticipantRegistrationPath,
  verifyOrganisationInvitation,
} from "@/lib/organisation-user-link"

export const dynamic = "force-dynamic"

export default async function RegisterOrganisationUserByCodePage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  let token = code
  try {
    token = decodeURIComponent(code)
  } catch {
    return <OrganisationUserInvalidLink />
  }

  const verified = verifyOrganisationInvitation(token)
  if (!verified.ok) {
    return <OrganisationUserInvalidLink />
  }

  redirect(organisationParticipantRegistrationPath(token))
}
