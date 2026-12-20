const reachStatistics = [
  {
    value: "4 years",
    description: "Delivering structured parent education",
  },
  {
    value: "More than 10,000 parents",
    description: "Given access through schools, direct registration and information evenings",
  },
  {
    value: "26 counties",
    description: "Reaching parent communities across Ireland",
  },
] as const

export function ReachStats() {
  return (
    <section aria-labelledby="reach-and-experience" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-12 lg:py-8">
        <h2 id="reach-and-experience" className="sr-only">
          Reach and experience
        </h2>
        <dl className="grid min-w-0 grid-cols-1 divide-y divide-primary-foreground/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {reachStatistics.map((statistic) => (
            <div key={statistic.value} className="min-w-0 px-2 py-4 text-center sm:px-5 sm:py-1 lg:px-8">
              <dt className="text-balance font-serif text-[1.5rem] font-medium leading-tight tracking-tight sm:text-[1.65rem] lg:text-3xl">
                {statistic.value}
              </dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-primary-foreground/90">
                {statistic.description}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-primary-foreground/80">
          Approximate cumulative reach includes parents offered access through participating schools,
          direct registrations and information-event audiences. It is not a count of unique attendees.
        </p>
      </div>
    </section>
  )
}
