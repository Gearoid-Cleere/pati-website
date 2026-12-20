import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ResearchStudy } from "@/components/research/study"

export const metadata: Metadata = {
  title: "Parenting Technology and Childhood in Ireland Research Report | PATI",
  description:
    "PATI’s 2026 Gap Analysis and Research Study explores the technology-related challenges facing parents, families and school communities in Ireland.",
}

export default function ParentingTechnologyChildhoodIrelandReportPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <ResearchStudy />
      </main>
      <Footer />
    </div>
  )
}
