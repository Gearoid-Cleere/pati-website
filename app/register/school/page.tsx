import { RegisterShell } from "@/components/register/register-shell"
import { SchoolForm } from "@/components/register/school-form"

export default function RegisterSchoolPage() {
  return (
    <RegisterShell
      eyebrow="For Schools"
      title="Annual School Partnership"
      description="This is the €499.95 Annual School Partnership. It covers both Parenting the Tech-Savvy Child and Parenting in the Age of AI. Parents at your school register once for €14.95 for both programme series during the 2026/27 academic year. Eligible teachers and staff receive both programmes and the relevant recordings. Programme recordings included with your registration remain available until 30 June 2027. This partnership already includes the January programme. Payment is completed securely with Stripe."
    >
      <SchoolForm />
    </RegisterShell>
  )
}
