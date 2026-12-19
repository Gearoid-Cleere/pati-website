const outcomes = [
  "Parents receive informed, practical guidance.",
  "Families gain greater confidence in setting boundaries.",
  "Schools and parents develop more consistent language.",
  "Staff are not expected to become technology-parenting specialists.",
]

export function SchoolsOutcomes() {
  return (
    <section aria-labelledby="school-outcomes-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          FOR YOUR SCHOOL COMMUNITY
        </p>
        <h2
          id="school-outcomes-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Practical support that extends beyond the programme
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {outcomes.map((outcome, index) => (
            <li
              key={outcome}
              className="flex min-w-0 gap-4 rounded-2xl border border-primary/15 bg-card px-5 py-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-lg text-primary-foreground">
                {index + 1}
              </span>
              <p className="min-w-0 self-center text-[15px] leading-relaxed text-foreground">{outcome}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
