const stakeholders = [
  {
    title: "Principal and school coordinator",
    items: [
      "A complete parent offer without developing a new programme",
      "Ready-to-share communications",
      "Direct PATI management of registered participants",
      "One clear school contact route",
    ],
  },
  {
    title: "Parents’ Association",
    items: [
      "A credible programme to promote",
      "Meeting materials and parent communications",
      "Practical resources to share",
      "Structured feedback opportunities",
    ],
  },
  {
    title: "Teachers and staff",
    items: [
      "Free eligible-staff access",
      "Understanding of the guidance parents receive",
      "Recordings and module summaries",
      "Greater consistency across school and family conversations",
    ],
  },
  {
    title: "Board of Management",
    items: [
      "A concise partnership and research briefing",
      "Visibility of parent needs and feedback themes",
      "Informed discussion of family technology concerns",
      "An annual summary and future priorities",
    ],
  },
]

export function SchoolsStakeholders() {
  return (
    <section aria-labelledby="school-stakeholders" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="school-stakeholders"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Value across the school community
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            One partnership gives each part of the school a defined role. None of those roles is to
            build the programme or manage parent access.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {stakeholders.map((stakeholder) => (
            <article key={stakeholder.title} className="min-w-0 rounded-2xl border border-border/60 bg-card p-7 sm:p-8">
              <h3 className="font-serif text-2xl font-medium text-foreground">{stakeholder.title}</h3>
              <ul className="mt-5 space-y-3">
                {stakeholder.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
