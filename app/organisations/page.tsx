import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { OrganisationsHero } from "@/components/organisations/hero"
import { OrganisationsValue } from "@/components/organisations/value"
import { OrganisationsPartnership } from "@/components/organisations/pricing"
import { OrganisationsIncluded } from "@/components/organisations/employer-case"
import { OrganisationsHowItWorks } from "@/components/organisations/how-it-works"
import { OrganisationsProgramme } from "@/components/organisations/programme"
import {
  OrganisationsExpert,
  OrganisationsTestimonials,
} from "@/components/organisations/testimonials"
import { OrganisationsFaq } from "@/components/organisations/faq"
import { OrganisationsFinalCta } from "@/components/organisations/final-cta"

export default function OrganisationsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <OrganisationsHero />
        <OrganisationsValue />
        <OrganisationsPartnership />
        <OrganisationsProgramme />
        <OrganisationsIncluded />
        <OrganisationsHowItWorks />
        <OrganisationsExpert />
        <OrganisationsTestimonials />
        <OrganisationsFaq />
        <OrganisationsFinalCta />
      </main>
      <Footer />
    </div>
  )
}
