import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

const facts = [
  "Four live online sessions",
  "Eight modules",
  "Led by Dr Richard Hogan",
  "Autumn 2026 live delivery completed",
]

export function ProgrammeHero() {
  return (
    <section aria-labelledby="tech-savvy-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-12 sm:px-8 lg:px-12 lg:pb-12 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            COMPLETED AUTUMN 2026 PROGRAMME
          </p>
          <h1
            id="tech-savvy-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Parenting the Tech-Savvy Child
          </h1>
          <p className="mt-4 font-serif text-xl font-medium tracking-tight text-foreground sm:text-2xl">
            A structured programme for parents
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            The programme helps parents understand and respond to the technology challenges affecting
            family life.
          </p>
          <ul className="mx-auto mt-6 grid max-w-xl gap-2 text-left sm:grid-cols-2">
            {facts.map((fact) => (
              <li key={fact} className="min-w-0 text-[15px] leading-relaxed text-foreground">
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild className={actionClass}>
              <Link href="#modules">Explore the modules</Link>
            </Button>
            <Button asChild variant="outline" className={actionClass}>
              <Link href={AI_PROGRAMME_PATH}>View the current live programme</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
