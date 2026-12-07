const topics = [
  "Technology and childhood",
  "Boundaries",
  "Gaming",
  "Online content",
  "Bullying",
  "Social media and anxiety",
  "Devices",
  "Family life",
]

export function ProgrammeOverview() {
  return (
    <section aria-labelledby="tech-savvy-overview-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="tech-savvy-overview-heading"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            What the programme covers
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Parenting the Tech-Savvy Child is a structured parent-education programme. It gives
            parents practical guidance on the technology questions that arise in everyday family
            life.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {topics.map((topic) => (
              <li key={topic} className="min-w-0 text-[15px] leading-relaxed text-foreground">
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
