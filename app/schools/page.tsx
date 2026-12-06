import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SchoolsHero } from "@/components/schools/hero"
import { SchoolsOptions } from "@/components/schools/options"
import { SchoolsIncluded } from "@/components/schools/included"
import { SchoolsParticipation } from "@/components/schools/participation"
import { SchoolsTestimonials } from "@/components/schools/testimonials"
import { SchoolsFaq } from "@/components/schools/faq"
import { SchoolsFinalCta } from "@/components/schools/final-cta"
import { isMidYearSchoolCheckoutReady } from "@/lib/stripe"

export const dynamic = "force-dynamic"

export default async function SchoolsPage() {
  const midYearCheckoutReady = await isMidYearSchoolCheckoutReady()
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <SchoolsHero />
        <SchoolsOptions midYearCheckoutReady={midYearCheckoutReady} />
        <SchoolsIncluded />
        <SchoolsParticipation />
        <SchoolsTestimonials />
        <SchoolsFaq />
        <SchoolsFinalCta midYearCheckoutReady={midYearCheckoutReady} />
      </main>
      <Footer />
    </div>
  )
}
