const stages = [
  {
    number: "01",
    title: "School onboarding",
    items: [
      "Nominate the school contact",
      "Receive the communications and registration pack",
      "Brief staff and the Parents’ Association",
    ],
  },
  {
    number: "02",
    title: "Autumn programme",
    items: [
      "Promote Parenting the Tech-Savvy Child",
      "Live programme delivery",
      "Staff participation",
      "Parent resources and recordings",
    ],
  },
  {
    number: "03",
    title: "January programme",
    items: [
      "Receive the January reactivation pack",
      "Promote Parenting in the Age of AI",
      "Live programme delivery",
      "Additional family resources and recordings",
    ],
  },
  {
    number: "04",
    title: "Review and continuation",
    items: [
      "Recordings remain available until 30 June 2027",
      "Gather parent and school feedback",
      "Provide PA and Board summary materials",
      "Identify future programme priorities",
    ],
  },
]

export function SchoolsTimeline() {
  return (
    <section aria-labelledby="school-year" className="bg-secondary/20 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="school-year"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Support across the academic year
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            The Annual School Partnership follows the school year, from onboarding through both
            programme series and the end-of-year review. A school joining through January School
            Programme Access begins with the January programme and does not receive retrospective
            live Autumn participation.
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
      </div>
    </section>
  )
}
