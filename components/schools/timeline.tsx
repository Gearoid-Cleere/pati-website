const stages = [
  {
    number: "01",
    title: "School onboarding",
    items: [
      "Nominate the school contact",
      "Receive the communications and registration pack for the chosen partnership",
      "Brief staff and the Parents’ Association",
    ],
  },
  {
    number: "02",
    title: "Autumn series",
    items: [
      "Promote Parenting the Tech-Savvy Child",
      "Live programme delivery",
      "Staff participation",
      "Parent resources and recordings",
    ],
  },
  {
    number: "03",
    title: "Spring series",
    items: [
      "Receive the Spring communications pack",
      "Promote Parenting in the Age of AI",
      "Live programme delivery from January 2027",
      "Additional family resources and recordings",
    ],
  },
  {
    number: "04",
    title: "Recordings, feedback and end-of-year review",
    items: [
      "Recordings remain available until 30 June 2027",
      "Gather parent and school feedback",
      "Provide PA and Board summary materials",
      "The partnership ends on 30 June 2027",
    ],
  },
]

export function SchoolsTimeline() {
  return (
    <section aria-labelledby="school-year" className="bg-secondary/20 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.18em] text-accent sm:tracking-[0.22em]">
            ACADEMIC YEAR 2026/27
          </p>
          <h2
            id="school-year"
            className="mt-4 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Support across the academic year
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            The Full Academic Year Partnership runs from onboarding through the Autumn series, the
            Spring series, and the review on 30 June 2027. A Mid-Year School Partnership begins
            with the Spring series and does not include live Autumn series participation.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stages.map((stage) => (
            <li key={stage.number} className="min-w-0 rounded-2xl border border-border/60 bg-card p-7">
              <p className="font-serif text-3xl font-normal tracking-tight text-primary">{stage.number}</p>
              <h3 className="mt-4 font-serif text-xl font-medium text-foreground">{stage.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {stage.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
          Each partnership applies to the 2026/27 academic year. Arrangements for 2027/28 will be
          offered separately.
        </p>
      </div>
    </section>
  )
}
