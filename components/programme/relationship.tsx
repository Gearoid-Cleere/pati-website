import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function ProgrammeRelationship() {
  return (
    <section aria-labelledby="tech-savvy-relationship-heading" className="bg-secondary py-8 lg:py-14 xl:py-[4.5rem]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          TWO COMPLEMENTARY PROGRAMMES
        </p>
        <h2
          id="tech-savvy-relationship-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Build the foundations. Then prepare for what comes next.
        </h2>
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-6">
          <article className="min-w-0 flex-1 rounded-2xl border border-primary/20 bg-card p-4 sm:p-6">
            <p className="text-sm font-medium tracking-[0.14em] text-primary">
              FOUNDATIONAL PROGRAMME
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground">
              Parenting the Tech-Savvy Child
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              Practical support for the technology, platforms, boundaries and family decisions
              parents are navigating now.
            </p>
          </article>
          <div className="flex items-center justify-center gap-2 lg:w-32 lg:flex-col lg:gap-3">
            <span aria-hidden="true" className="h-6 w-px bg-primary/30 lg:hidden" />
            <span aria-hidden="true" className="hidden h-px w-8 bg-primary/30 lg:block" />
            <p className="text-center text-sm font-medium tracking-[0.12em] text-primary">
              Builds towards
            </p>
            <span aria-hidden="true" className="hidden h-px w-8 bg-primary/30 lg:block" />
            <span aria-hidden="true" className="h-6 w-px bg-primary/30 lg:hidden" />
          </div>
          <article className="min-w-0 flex-1 rounded-2xl border border-primary/20 bg-card p-4 sm:p-6">
            <p className="text-sm font-medium tracking-[0.14em] text-primary">
              CURRENT LIVE PROGRAMME
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-foreground">
              Parenting in the Age of AI
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              Helping parents understand AI and prepare children for a changing world.
            </p>
          </article>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Access Parenting the Tech-Savvy Child recordings through PATI’s current participant bundle
          and join the live Parenting in the Age of AI programme.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild className={actionClass}>
            <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
          </Button>
          <Link
            href="#modules"
            className="inline-flex min-h-12 items-center justify-center rounded-md px-1 text-center text-[15px] font-medium leading-snug text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Review the Tech-Savvy modules
          </Link>
        </div>
      </div>
    </section>
  )
}
