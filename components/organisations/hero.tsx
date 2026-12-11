import Link from "next/link"
import { Button } from "@/components/ui/button"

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
            A practical parenting benefit for your people
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Add expert-led parenting support to your employee-wellbeing offer without creating
            another programme for your team to administer.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground sm:text-lg">
            Your organisation pays €999.95 to establish the partnership and receive its private
            employee-registration route. Participating employees register individually for €24.95.
          </p>
          <div className="mt-6">
            <Button asChild className="h-11 px-6 text-[15px]">
              <Link href="#organisation-partnership">View the organisation partnership</Link>
            </Button>
            <p className="mt-4 text-[15px] text-muted-foreground">
              <Link href="/contact" className="font-medium text-foreground underline-offset-4 hover:underline">
                Contact PATI
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
