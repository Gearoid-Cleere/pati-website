import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutPageContent } from "@/components/about"

export const metadata: Metadata = {
  title: "About the Institute | PATI",
  description:
    "Why the Parenting and Technology Institute exists, how its systems-based approach supports families, and who leads PATI.",
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <AboutPageContent />
      </main>
      <Footer />
    </div>
  )
}
