import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProgrammeHeroVisual } from "@/components/programme/hero-visual"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

const facts = [
  "Eight modules",
  "Four original live evenings",
  "Led by Dr Richard Hogan",
  "Recordings available through the current PATI participant bundle",
]

export function ProgrammeHero() {
  return (
    <section aria-labelledby="tech-savvy-heading" className="bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 pb-8 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)] lg:gap-12 lg:px-12 lg:pb-12 lg:pt-16">
        <div className="min-w-0 max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            PATI’S FOUNDATIONAL PROGRAMME
          </p>
          <h1
            id="tech-savvy-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Parenting the Tech-Savvy Child
          </h1>
          <p className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground sm:text-2xl">
            Practical guidance for the digital issues families are already navigating
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            An eight-module parent-education programme covering technology, boundaries, gaming,
            online content, bullying, social media, devices and healthier family life.
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2">
            {facts.map((fact) => (
              <li
                key={fact}
                className={`min-w-0 text-[15px] leading-relaxed text-foreground ${
                  fact.startsWith("Recordings") ? "sm:col-span-2" : ""
                }`}
              >
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild className={actionClass}>
              <Link href="#modules">Explore the eight modules</Link>
            </Button>
            <Button asChild variant="outline" className={actionClass}>
              <Link href="#access">Access the programme now</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Originally delivered live in Autumn 2026 · Recordings currently available
          </p>
        </div>
        <ProgrammeHeroVisual />
      </div>
    </section>
  )
}
