import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProgrammeHero } from "@/components/programme/hero"
import { ProgrammeModules } from "@/components/programme/modules"
import { ProgrammeWeeks } from "@/components/programme/weeks"
import { ProgrammeAccess } from "@/components/programme/access"
import { ProgrammeDelivery } from "@/components/programme/delivery"
import { ProgrammeFaq } from "@/components/programme/faq"
import { ProgrammeClosing } from "@/components/programme/closing"

export default function ProgrammePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <ProgrammeHero />
        <ProgrammeModules />
        <ProgrammeWeeks />
        <ProgrammeAccess />
        <ProgrammeDelivery />
        <ProgrammeFaq />
        <ProgrammeClosing />
      </main>
      <Footer />
    </div>
  )
}
