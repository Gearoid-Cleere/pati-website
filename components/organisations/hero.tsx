import Link from "next/link"
import { Button } from "@/components/ui/button"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function OrganisationsHero() {
  return (
    <section aria-labelledby="organisations-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-12 lg:pb-10 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            FOR HR, PEOPLE AND WELLBEING TEAMS
          </p>
          <h1
            id="organisations-hero-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Practical parenting support for your people—without another programme for HR to manage
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Add expert-led support for working parents navigating AI, technology and family life.
            PATI manages registration, participant communication and programme delivery; your
            organisation provides the trusted internal route.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild className={actionClass}>
              <Link href="#organisation-partnership">See the organisation partnership</Link>
            </Button>
            <Button asChild variant="outline" className={actionClass}>
              <Link href="/contact">Talk to PATI</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
