const pack = [
  {
    title: "Two parent-education series",
    text: "Access across Parenting the Tech-Savvy Child and Parenting in the Age of AI.",
  },
  {
    title: "Private employee invitation",
    text: "A signed organisation-specific PATI link for internal distribution.",
  },
  {
    title: "Internal communications pack",
    text: "Ready-to-use email, intranet, Teams or Slack wording and clear employee instructions.",
  },
  {
    title: "Managed participant journey",
    text: "PATI manages individual registration, participant payment, programme access and communications.",
  },
  {
    title: "Live delivery and recordings",
    text: "PATI delivers the live programme and provides the relevant recording access.",
  },
  {
    title: "Implementation support",
    text: "Clear instructions for the organisation contact, with card or invoice options and a PATI contact route.",
  },
]

export function OrganisationsIncluded() {
  return (
    <section aria-labelledby="organisation-pack-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            YOUR ORGANISATION PARTNERSHIP
          </p>
          <h2
            id="organisation-pack-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Everything ready to share
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            PATI gives your organisation the programme access, communications and supported
            registration journey needed to introduce the partnership internally.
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
