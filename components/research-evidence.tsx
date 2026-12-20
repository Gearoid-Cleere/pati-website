import Link from "next/link"
import { Button } from "@/components/ui/button"

const figures = [
  { value: "1,182", label: "parent and guardian responses" },
  { value: "56", label: "school leadership and policy responses" },
  { value: "608", label: "responses supported school-wide approaches" },
] as const

export function ResearchEvidence() {
  return (
    <section aria-labelledby="research-evidence-heading" className="bg-background py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-border bg-secondary/30 px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            RESEARCH & INSIGHTS
          </p>
          <h2
            id="research-evidence-heading"
            className="mt-3 max-w-3xl text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Parenting, Technology and Childhood in Ireland
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-4">
            PATI’s 2026 study draws on responses from 1,182 parents and guardians and 56 school
            leadership and policy respondents, examining the practical challenges families and
            schools face around technology, smartphones, online platforms and digital family life.
          </p>

          <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {figures.map((figure) => (
              <div
                key={figure.label}
                className="flex min-w-0 items-baseline gap-3 rounded-2xl border border-primary/15 bg-card px-4 py-3 sm:block sm:px-5 sm:py-4"
              >
                <dt className="shrink-0 font-serif text-3xl font-normal tracking-tight text-foreground">
                  {figure.value}
                </dt>
                <dd className="text-[15px] leading-snug text-muted-foreground sm:mt-1.5">{figure.label}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Findings from participating PATI school communities and respondents.
          </p>

          <div className="mt-5">
            <Button asChild variant="outline" className="h-12 px-6 text-[15px]">
              <Link href="/research/parenting-technology-childhood-ireland-2026">
                Explore the research
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
