import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH, TECH_SAVVY_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug"

export function ProgrammePortfolio() {
  return (
    <section aria-labelledby="pati-programmes-heading" className="bg-background py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            PATI PROGRAMMES
          </p>
          <h2
            id="pati-programmes-heading"
            className="mt-3 text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Foundations for today. Preparation for what comes next.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-4">
            PATI’s two connected parent-education programmes address the technology challenges
            families are already navigating and the AI-driven changes now emerging.
          </p>
        </div>

        <div className="mt-6 grid items-stretch gap-3 md:grid-cols-2 md:gap-4 lg:mt-8 lg:gap-6">
          <article className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              FOUNDATIONAL PROGRAMME
            </p>
            <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-[1.75rem]">
              Parenting the Tech-Savvy Child
            </h3>
            <p className="mt-2 text-sm font-medium tracking-[0.14em] text-muted-foreground">
              4 weeks · 8 modules
            </p>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              Practical support for technology, boundaries, gaming, online content, social pressures,
              devices and healthier family life.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground">
              Originally delivered live · Recordings currently available through the PATI participant
              bundle
            </p>
            <div className="mt-5">
              <Button asChild variant="outline" className={actionClass}>
                <Link href={TECH_SAVVY_PROGRAMME_PATH}>Explore the foundational programme</Link>
              </Button>
            </div>
          </article>

          <p className="text-center text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground md:hidden">
            Builds towards
          </p>

          <article className="flex min-w-0 flex-col rounded-2xl border border-primary/20 bg-secondary/40 p-5 sm:p-6">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              CURRENT LIVE PROGRAMME
            </p>
            <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-foreground sm:text-[1.75rem]">
              Parenting in the Age of AI
            </h3>
            <p className="mt-2 text-sm font-medium tracking-[0.14em] text-muted-foreground">
              4 weeks · 8 modules
            </p>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              Helping parents understand artificial intelligence, navigate its challenges and
              opportunities, and prepare children for a changing world.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground">
              Four Tuesday evenings · Starts 19 January 2027
            </p>
            <div className="mt-5">
              <Button asChild className={actionClass}>
                <Link href={AI_PROGRAMME_PATH}>Explore the current programme</Link>
              </Button>
            </div>
          </article>
        </div>
        <p className="mt-4 hidden text-center text-sm leading-relaxed text-muted-foreground md:block">
          The foundational programme builds towards Parenting in the Age of AI.
        </p>
      </div>
    </section>
  )
}
