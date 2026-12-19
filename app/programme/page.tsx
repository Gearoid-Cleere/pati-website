import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProgrammeHero } from "@/components/programme/hero"
import { ProgrammeOverview } from "@/components/programme/overview"
import { ProgrammeModules } from "@/components/programme/modules"
import { ProgrammeAccess } from "@/components/programme/access"
import { ProgrammeStory } from "@/components/programme/story"
import { ProgrammeDelivery } from "@/components/programme/delivery"
import { ProgrammeFaq } from "@/components/programme/faq"
import { ProgrammeRelationship } from "@/components/programme/relationship"

export default function ProgrammePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <ProgrammeHero />
        <ProgrammeOverview />
        <ProgrammeModules />
        <ProgrammeAccess />
        <ProgrammeStory />
        <ProgrammeDelivery />
        <ProgrammeFaq />
        <ProgrammeRelationship />
      </main>
      <Footer />
    </div>
  )
}
