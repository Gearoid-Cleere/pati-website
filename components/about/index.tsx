import { AboutHero } from "@/components/about/hero"
import { AboutOrigin } from "@/components/about/origin"
import { AboutDifference } from "@/components/about/difference"
import { AboutSystemsApproach } from "@/components/about/systems-approach"
import { AboutParentsCentral } from "@/components/about/parents-central"
import { AboutFounders } from "@/components/about/founders"
import { AboutWhyMatters } from "@/components/about/why-matters"
import { AboutInstitutionalLinks } from "@/components/about/institutional-links"
import { AboutExploreCta } from "@/components/about/explore-cta"

/** Composed About page sections (used by `app/about/page.tsx`). */
export function AboutPageContent() {
  return (
    <>
      <AboutHero />
      <AboutOrigin />
      <AboutDifference />
      <AboutSystemsApproach />
      <AboutParentsCentral />
      <AboutFounders />
      <AboutWhyMatters />
      <AboutInstitutionalLinks />
      <AboutExploreCta />
    </>
  )
}