import type { Metadata } from "next"
import { RegisterShell } from "@/components/register/register-shell"
import { OrganisationUserForm } from "@/components/register/organisation-user-form"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"

export const metadata: Metadata = {
  title: "Organisation participant registration | Parenting in the Age of AI | PATI",
  robots: { index: false, follow: false },
}

export default function RegisterAiOrganisationUserPage() {
  return (
    <RegisterShell
      eyebrow="Organisation Participant"
      title="Register for Parenting in the Age of AI"
      description="This €24.95 January organisation-participant registration includes the Autumn Parenting the Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, the January programme recordings, and recording access until 30 June 2027. It is for employees and parents associated with an organisation that already has annual PATI access. Payment is completed securely with Stripe."
    >
      <OrganisationUserForm offering={OFFERING_AGE_OF_AI} />
    </RegisterShell>
  )
}
