const points = [
  {
    title: "Relevant family support",
    text: "Help working parents navigate questions about technology, boundaries, online life and AI with greater confidence.",
  },
  {
    title: "An expert-led wellbeing benefit",
    text: "Add structured parent education to your employee-wellbeing offer, led by an experienced family psychotherapist.",
  },
  {
    title: "Straightforward to introduce",
    text: "Share one private registration route internally. PATI manages individual registration, joining information, programme access and recordings.",
  },
]

export function OrganisationsValue() {
  return (
    <section aria-labelledby="organisation-value-heading" className="bg-secondary py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          WHY OFFER PATI?
        </p>
        <h2
          id="organisation-value-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Practical support for working parents
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Give employees who are parents access to credible, expert-led guidance on the technology
          and AI issues affecting family life.
        </p>
        <ul className="mt-6 grid gap-x-10 gap-y-5 lg:grid-cols-3">
          {points.map((point) => (
            <li key={point.title} className="min-w-0">
              <h3 className="font-serif text-lg font-medium tracking-tight text-foreground">
                {point.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
