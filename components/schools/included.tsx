const pack = [
  {
    title: "Parent programme",
    text: "Live expert-led parent education, with relevant recordings available until 30 June 2027.",
  },
  {
    title: "Principal’s communications pack",
    text: "Ready-to-use email, newsletter and school-app wording, together with clear registration instructions.",
  },
  {
    title: "Family resources",
    text: "Practical guidance and supporting materials that schools can share with parents.",
  },
  {
    title: "Staff access",
    text: "Eligible teachers and staff receive programme access at no additional cost within the applicable partnership.",
  },
  {
    title: "Parents’ Association pack",
    text: "Concise programme information and ready-to-share materials for introducing PATI to the parent community.",
  },
  {
    title: "Board summary",
    text: "A short overview of the programme, its purpose and how the school is supporting parent education.",
  },
]

export function SchoolsIncluded() {
  return (
    <section id="included" aria-labelledby="school-pack-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            YOUR SCHOOL PARTNERSHIP PACK
          </p>
          <h2
            id="school-pack-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Everything ready to share
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            PATI gives your school the programme access, communications and supporting materials
            needed to introduce the partnership to its community.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pack.map((item) => (
            <article key={item.title} className="min-w-0 rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
