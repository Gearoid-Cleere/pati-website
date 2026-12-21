import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LeadershipPageContent } from "@/components/leadership/page"

export const metadata: Metadata = {
  title: "Leadership | PATI",
  description:
    "Meet Dr Richard Hogan and Garry Cleere, co-founders of the Parenting and Technology Institute, and how their complementary expertise shapes PATI’s work.",
}

export default function LeadershipPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <LeadershipPageContent />
      </main>
      <Footer />
    </div>
  )
}
