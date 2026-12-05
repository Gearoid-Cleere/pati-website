import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SchoolsHero() {
  return (
    <section aria-labelledby="schools-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 sm:px-8 lg:px-12 lg:pb-20 lg:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-balance text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.22em]">
            FOR SCHOOLS · ACADEMIC YEAR 2026/27
          </p>
          <h1
            id="schools-hero-heading"
            className="mt-5 text-balance font-serif text-[2.5rem] font-normal leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
          >
            A complete parent-education partnership for the school year
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
            Give your parent community expert guidance on technology and AI without creating another
            programme for your staff to organise. PATI delivers the live education, recordings,
            family resources and ready-to-share communications. Your school provides the trusted
            connection to parents.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild className="h-12 w-full px-8 text-[15px] sm:w-auto">
              <Link href="#school-options">Compare school access</Link>
            </Button>
            <Button asChild variant="outline" className="h-12 w-full px-8 text-[15px] sm:w-auto">
              <Link href="#included">See everything included</Link>
            </Button>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            PATI delivers · Your school shares · Parents register directly · Staff access is included
          </p>
        </div>
      </div>
    </section>
  )
}
