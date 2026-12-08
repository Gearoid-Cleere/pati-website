import type { Metadata } from "next"
import { RegisterShell } from "@/components/register/register-shell"
import { ParentForm } from "@/components/register/parent-form"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"

export const metadata: Metadata = {
  title: "Register: Parenting in the Age of AI | PATI",
  robots: { index: false, follow: false },
}

export default function RegisterAiParentPage() {
  return (
    <RegisterShell
      eyebrow="Independent Parent"
      title="Register: Parenting in the Age of AI"
      balanceTitle
      description="Independent parent registration is €79.95. It includes the Autumn Parenting the Tech-Savvy Child recordings, the live Parenting in the Age of AI programme beginning Tuesday, 19 January 2027, and its recordings. Programme recordings included with your registration remain available until 30 June 2027. Participating-school parents register separately for €14.95. Payment is completed securely with Stripe."
    >
      <ParentForm offering={OFFERING_AGE_OF_AI} />
    </RegisterShell>
  )
}
