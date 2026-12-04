import type { Metadata } from "next"
import { RegisterShell } from "@/components/register/register-shell"
import { SchoolForm } from "@/components/register/school-form"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"

export const metadata: Metadata = {
  title: "January School Programme Access | PATI",
  robots: { index: false, follow: false },
}

export default function RegisterAiSchoolPage() {
  return (
    <RegisterShell
      eyebrow="Parenting in the Age of AI"
      title="January School Programme Access"
      price="€199.95"
      description="January School Programme Access, at €199.95, provides the school with the live January Parenting in the Age of AI programme. It does not provide retrospective live Autumn participation. Individually registered paying parents also receive the Autumn Parenting the Tech-Savvy Child recordings. Eligible teachers and staff receive the January programme and its recordings only. Programme recordings included with your registration remain available until 30 June 2027. A school holding the €499.95 Annual School Partnership is already entitled to the January programme and must not purchase this access separately. Payment is completed securely with Stripe."
    >
      <SchoolForm offering={OFFERING_AGE_OF_AI} />
    </RegisterShell>
  )
}
