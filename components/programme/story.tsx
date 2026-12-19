const sessions = [
  {
    date: "Tuesday, 29 September 2026",
    modules: "The Age of Technology · Boundaries",
  },
  {
    date: "Tuesday, 13 October 2026",
    modules: "Gaming · Pornography",
  },
  {
    date: "Tuesday, 20 October 2026",
    modules: "Bullying · Social Media & Anxiety",
  },
  {
    date: "Tuesday, 3 November 2026",
    modules: "Technology & Devices · Thriving as a Family",
  },
]

export function ProgrammeStory() {
  return (
    <section aria-labelledby="tech-savvy-story-heading" className="bg-background py-8 lg:py-14 xl:py-[4.5rem]">
      <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-6 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12">
        <div className="min-w-0">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            WHERE THE WORK BEGAN
          </p>
          <h2
            id="tech-savvy-story-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            The foundations of PATI’s practical approach
          </h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Parenting the Tech-Savvy Child brought PATI’s family-psychotherapy and learning-design
              perspectives together around the digital issues parents were already encountering at
              home.
            </p>
            <p>
              Its practical, balanced approach—less fear, greater understanding and clearer
              action—continues to shape PATI’s work with parents, schools and organisations.
            </p>
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-center rounded-2xl border border-primary/20 bg-card p-4 sm:p-5">
          <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
            Original live delivery
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            First delivered live across four online evenings in Autumn 2026.
          </p>
          <details className="mt-3 rounded-xl border border-border/70 bg-background">
            <summary className="flex min-h-11 cursor-pointer list-none items-center px-4 py-2 text-[15px] font-medium text-foreground marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              View the original live schedule
            </summary>
            <ol className="divide-y divide-border/70 border-t border-border/70 px-4">
              {sessions.map((session, index) => (
                <li key={session.date} className="flex min-w-0 gap-3 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-serif text-sm text-primary">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-base font-medium tracking-tight text-foreground">
                      {session.date}
                    </p>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-muted-foreground">
                      {session.modules}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </section>
  )
}
