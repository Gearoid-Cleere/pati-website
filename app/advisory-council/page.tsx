import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdvisoryCouncilPageContent } from "@/components/advisory-council/page"

export const metadata: Metadata = {
  title: "International Advisory Council | PATI",
  description:
    "PATI is developing an International Advisory Council to bring multidisciplinary perspective to its programmes, research and partnerships.",
}

export default function AdvisoryCouncilPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <AdvisoryCouncilPageContent />
      </main>
      <Footer />
    </div>
  )
}
