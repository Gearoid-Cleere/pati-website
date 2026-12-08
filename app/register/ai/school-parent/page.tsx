import type { Metadata } from "next"
import { RegisterShell } from "@/components/register/register-shell"
import { SchoolParentForm } from "@/components/register/school-parent-form"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"

export const metadata: Metadata = {
  title: "School parent registration | Parenting in the Age of AI | PATI",
  robots: { index: false, follow: false },
}

export default function RegisterAiSchoolParentPage() {
  return (
    <RegisterShell
      eyebrow="School Parent"
      title="Register: Parenting in the Age of AI"
      balanceTitle
      description="This €14.95 registration is for a parent at a participating school who still needs January access. It includes the Autumn Parenting the Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, and its recordings, available until 30 June 2027. If you already registered and paid €14.95 through an Annual Partner school during the Autumn programme, you do not need to register or pay again for January. PATI will provide your January programme access separately."
    >
      <SchoolParentForm offering={OFFERING_AGE_OF_AI} />
    </RegisterShell>
  )
}
