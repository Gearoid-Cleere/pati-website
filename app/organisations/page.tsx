import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { OrganisationsHero } from "@/components/organisations/hero"
import { OrganisationsValue } from "@/components/organisations/value"
import { OrganisationsPartnershipVisual } from "@/components/organisations/partnership-visual"
import { OrganisationsPartnership } from "@/components/organisations/pricing"
import { OrganisationsPrivacy } from "@/components/organisations/privacy"
import { OrganisationsIncluded } from "@/components/organisations/employer-case"
import { OrganisationsProgramme } from "@/components/organisations/programme"
import { OrganisationsHowItWorks } from "@/components/organisations/how-it-works"
import { OrganisationsProof } from "@/components/organisations/testimonials"
import { OrganisationsFaq } from "@/components/organisations/faq"
import { OrganisationsFinalCta } from "@/components/organisations/final-cta"

export default function OrganisationsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <OrganisationsHero />
        <OrganisationsValue />
        <OrganisationsPartnershipVisual />
        <OrganisationsPartnership />
        <OrganisationsPrivacy />
        <OrganisationsIncluded />
        <OrganisationsProgramme />
        <OrganisationsHowItWorks />
        <OrganisationsProof />
        <OrganisationsFaq />
        <OrganisationsFinalCta />
      </main>
      <Footer />
    </div>
  )
}
