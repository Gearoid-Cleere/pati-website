import type { Metadata } from "next"
import { RegisterShell } from "@/components/register/register-shell"
import { SchoolForm } from "@/components/register/school-form"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"
import { MID_YEAR_SCHOOL_PRICE_LABEL } from "@/lib/registration"
import { isMidYearSchoolCheckoutReady } from "@/lib/stripe"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Mid-Year School Partnership | PATI",
  robots: { index: false, follow: false },
}

export default async function RegisterAiSchoolPage() {
  const cardPaymentReady = await isMidYearSchoolCheckoutReady()

  return (
    <RegisterShell
      eyebrow="MID-YEAR SCHOOL PARTNERSHIP"
      title="Register your school for the Spring series"
      year="ACADEMIC YEAR 2026/27"
      price={MID_YEAR_SCHOOL_PRICE_LABEL}
      description={`For schools joining for the Spring series during the second half of Academic Year 2026/27. Spring series: Parenting in the Age of AI. This ${MID_YEAR_SCHOOL_PRICE_LABEL} partnership lets the school offer the live Spring series to its community. Individually registered parents pay €14.95 and receive the Autumn recordings together with the live Spring series and its recordings. Eligible teachers and staff receive the Spring series and its recordings only. The partnership applies to Academic Year 2026/27. Access and relevant recordings continue until 30 June 2027. It does not create an entitlement or obligation for Academic Year 2027/28. A Full Academic Year Partner school already has Spring access and must not purchase this offer separately.`}
    >
      <SchoolForm offering={OFFERING_AGE_OF_AI} cardPaymentReady={cardPaymentReady} />
    </RegisterShell>
  )
}
