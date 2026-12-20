import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ResearchHub } from "@/components/research/hub"

export const metadata: Metadata = {
  title: "Research & Insights | PATI",
  description:
    "PATI research and practical insights on technology, AI and childhood, including the 2026 Parenting, Technology and Childhood in Ireland interim findings.",
}

export default function ResearchPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <ResearchHub />
      </main>
      <Footer />
    </div>
  )
}
