import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function ParentsHero() {
  return (
    <section aria-labelledby="parents-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-12 lg:pb-10 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            FOR PARENTS
          </p>
          <h1
            id="parents-hero-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Practical support for parenting in the age of AI
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            PATI provides expert-led parent education to help families understand AI, technology
            and the changing digital world. Parenting in the Age of AI is four live online
            evenings, beginning Tuesday, 19 January 2027. Recordings are included, with access
            until 30 June 2027.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild className={actionClass}>
              <Link href="#parent-access">Choose how to join</Link>
            </Button>
            <Button asChild variant="outline" className={actionClass}>
              <Link href={AI_PROGRAMME_PATH}>Explore the programme</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
