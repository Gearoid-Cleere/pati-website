import Link from "next/link"
import { Button } from "@/components/ui/button"
import { aiProgramme } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function AiProgrammeHero() {
  return (
    <section aria-labelledby="ai-programme-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-12 sm:px-8 lg:px-12 lg:pb-12 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            LIVE ONLINE PROGRAMME · JANUARY 2027
          </p>
          <h1
            id="ai-programme-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {aiProgramme.title}
          </h1>
          <p className="mt-4 text-sm font-medium tracking-[0.16em] text-muted-foreground">
            {aiProgramme.duration}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {aiProgramme.description}
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground">
            Four Tuesday evenings · 19 January–9 February 2027 · 7:00pm Ireland time
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Led by Dr Richard Hogan, Family Psychotherapist, author of Parenting the Screenager and
            Co-Founder of the Parenting and Technology Institute.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild variant="outline" className={actionClass}>
              <Link href="#schedule">View the four evenings</Link>
            </Button>
            <Button asChild className={actionClass}>
              <Link href="#access">Choose how to join</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
