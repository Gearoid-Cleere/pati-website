const weeks = [
  {
    week: 1,
    date: "Tuesday, 29 September 2026",
    modules: [
      { number: "01", title: "The Age of Technology" },
      { number: "02", title: "Boundaries" },
    ],
  },
  {
    week: 2,
    date: "Tuesday, 13 October 2026",
    modules: [
      { number: "03", title: "Gaming" },
      { number: "04", title: "Pornography" },
    ],
  },
  {
    week: 3,
    date: "Tuesday, 20 October 2026",
    modules: [
      { number: "05", title: "Bullying" },
      { number: "06", title: "Social Media & Anxiety" },
    ],
  },
  {
    week: 4,
    date: "Tuesday, 3 November 2026",
    modules: [
      { number: "07", title: "Technology & Devices" },
      { number: "08", title: "Thriving as a Family" },
    ],
  },
]

export function ProgrammeWeeks() {
  return (
    <section
      id="weeks"
      aria-labelledby="tech-savvy-weeks-heading"
      className="scroll-mt-24 bg-background py-10"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-primary">
            ORIGINAL LIVE PROGRAMME
          </p>
          <h2
            id="tech-savvy-weeks-heading"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Four weeks. Two modules each week.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Parenting the Tech-Savvy Child was originally delivered live across four online evenings.
            Each week brought together two connected modules.
          </p>
        </div>

        <ol className="mt-5 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-2 md:gap-5">
          {weeks.map((week) => (
            <li
              key={week.week}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-border/60 bg-card p-4 shadow-sm sm:p-6"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                Week {week.week}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Original live date: {week.date}
              </p>
              <ul className="mt-4 space-y-3 border-t border-border/60 pt-4">
                {week.modules.map((module) => (
                  <li key={module.number} className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs font-semibold text-primary">
                      {module.number}
                    </span>
                    <span className="min-w-0 text-[15px] font-medium leading-snug text-foreground">
                      {module.title}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
