import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SchoolsHero() {
  return (
    <section aria-labelledby="schools-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-12 lg:pb-10 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            FOR SCHOOLS · ACADEMIC YEAR 2026/27
          </p>
          <h1
            id="schools-hero-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Bring expert parent education to your school—without adding to staff workload
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Choose the partnership that applies to your school. PATI provides the programmes,
            communications and access; your school simply shares them with its community.
          </p>
          <div className="mt-6">
            <Button asChild className="h-11 px-6 text-[15px]">
              <Link href="#school-options">View school options</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
