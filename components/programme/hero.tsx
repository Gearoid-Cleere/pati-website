import Link from "next/link"
import { Button } from "@/components/ui/button"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function ProgrammeHero() {
  return (
    <section aria-labelledby="tech-savvy-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-10 sm:px-8 lg:px-12 lg:pb-8 lg:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            PATI’S FOUNDATIONAL PROGRAMME
          </p>
          <h1
            id="tech-savvy-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Parenting the Tech-Savvy Child
          </h1>
          <p className="mt-4 text-sm font-medium tracking-[0.16em] text-muted-foreground">
            4 weeks · 8 modules
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A practical, expert-led programme helping parents understand technology, establish
            boundaries, respond to online challenges and support healthier family life.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground">
            Originally delivered live across four online evenings · Recordings currently available
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Led by Dr Richard Hogan, Family Psychotherapist and Co-Founder of the Parenting and
            Technology Institute (PATI).
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild className={actionClass}>
              <Link href="#weeks">View the four weeks</Link>
            </Button>
            <Button asChild variant="outline" className={actionClass}>
              <Link href="#access">Access the recordings</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
