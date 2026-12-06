import type { Metadata } from "next"
import { OrganisationUserForm } from "@/components/register/organisation-user-form"
import { OrganisationUserInvalidLink } from "@/components/register/organisation-user-invalid"
import { RegisterShell } from "@/components/register/register-shell"
import { verifyOrganisationInvitation } from "@/lib/organisation-user-link"
import { ORGANISATION_PARTICIPANT_PRICE_LABEL } from "@/lib/registration"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Organisation participant registration | PATI",
  robots: { index: false, follow: false },
}

export default async function RegisterAiOrganisationUserInvitationPage({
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

  return (
    <RegisterShell
      eyebrow="Organisation participant"
      title={`Register through ${verified.invitation.organisationName}`}
      year="Academic Year 2026/27"
      price={ORGANISATION_PARTICIPANT_PRICE_LABEL}
      description={`This registration includes the Autumn Parenting the Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, the Spring programme recordings, and relevant access until 30 June 2027.`}
    >
      <OrganisationUserForm
        organisationName={verified.invitation.organisationName}
        invitation={token}
      />
    </RegisterShell>
  )
}
