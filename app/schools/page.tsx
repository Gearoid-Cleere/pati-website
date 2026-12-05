import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SchoolsHero } from "@/components/schools/hero"
import { SchoolsAdministration } from "@/components/schools/administration"
import { SchoolsIncluded } from "@/components/schools/included"
import { SchoolsTimeline } from "@/components/schools/timeline"
import { SchoolsStakeholders } from "@/components/schools/stakeholders"
import { SchoolsOptions } from "@/components/schools/options"
import { SchoolsParticipation } from "@/components/schools/participation"
import { SchoolsTestimonials } from "@/components/schools/testimonials"
import { SchoolsFaq } from "@/components/schools/faq"
import { SchoolsFinalCta } from "@/components/schools/final-cta"

export default function SchoolsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <SchoolsHero />
        <SchoolsAdministration />
        <SchoolsIncluded />
        <SchoolsTimeline />
        <SchoolsStakeholders />
        <SchoolsOptions />
        <SchoolsParticipation />
        <SchoolsTestimonials />
        <SchoolsFaq />
        <SchoolsFinalCta />
      </main>
      <Footer />
    </div>
  )
}
