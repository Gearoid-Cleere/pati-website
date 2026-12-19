import Link from "next/link"

const figures = [
  { value: "1,182", label: "parent and guardian responses" },
  { value: "56", label: "school leadership and policy responses" },
  { value: "608", label: "responses supported school-wide approaches" },
  { value: "25", label: "DEIS schools in the Autumn initiative" },
]

export function SchoolsEvidence() {
  return (
    <section aria-labelledby="school-evidence-heading" className="bg-secondary/30 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <h2
          id="school-evidence-heading"
          className="max-w-3xl text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-3xl"
        >
          The need is already visible in school communities
        </h2>
        <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {figures.map((figure) => (
            <div
              key={figure.label}
              className="min-w-0 rounded-2xl border border-primary/15 bg-card px-4 py-4 sm:px-5"
            >
              <dt className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
                {figure.value}
              </dt>
              <dd className="mt-2 text-[15px] leading-snug text-muted-foreground">{figure.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Findings from participating PATI school communities and respondents.
        </p>
        <Link
          href="/research/parenting-technology-childhood-ireland-2026"
          className="mt-3 inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Explore the research →
        </Link>
      </div>
    </section>
  )
}
