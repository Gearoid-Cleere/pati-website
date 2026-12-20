import { HomeHeader } from "@/components/home-header"
import { Hero } from "@/components/hero"
import { ReachStats } from "@/components/reach-stats"
import { WhoWeHelp } from "@/components/who-we-help"
import { ProgrammePortfolio } from "@/components/programme-portfolio"
import { PathwayCards } from "@/components/pathway-cards"
import { ResearchEvidence } from "@/components/research-evidence"
import { Expertise } from "@/components/expertise"
import { Testimonials } from "@/components/testimonials"
import { FinalCta } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <HomeHeader />

      <main className="flex-1">
        <Hero />
        <ReachStats />
        <WhoWeHelp />
        <ProgrammePortfolio />
        <PathwayCards />
        <ResearchEvidence />
        <Expertise />
        <Testimonials />
        <FinalCta />
      </main>

      <Footer />
    </div>
  )
}
