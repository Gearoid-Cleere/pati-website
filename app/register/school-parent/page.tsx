import { RegisterShell } from "@/components/register/register-shell"
import { SchoolParentForm } from "@/components/register/school-parent-form"

export default function RegisterSchoolParentPage() {
  return (
    <RegisterShell
      eyebrow="School Parent"
      title="Register as a School Parent"
      description="Parents at an Annual Partner school register once for €14.95. That registration covers both programme series during the relevant school year. Programme recordings included with your registration remain available until 30 June 2027. Complete your details below, including your school name, then pay €14.95 securely with Stripe."
    >
      <SchoolParentForm />
    </RegisterShell>
  )
}
