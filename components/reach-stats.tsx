const reachStatistics = [
  {
    value: "4 years",
    description: "Delivering structured parent education",
  },
  {
    value: "Approximately 10,000 parents",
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
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.22em] text-primary-foreground/80">
            REACH & EXPERIENCE
          </p>
          <h2
            id="reach-and-experience"
            className="mt-4 font-serif text-[2rem] font-normal tracking-tight text-balance sm:text-4xl"
          >
            Supporting parents across Ireland
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-foreground/90">
            Working directly with parents and through schools, PATI has developed a growing national reach.
          </p>
        </div>

        <dl className="mx-auto mt-12 grid min-w-0 max-w-5xl grid-cols-1 divide-y divide-primary-foreground/20 lg:mt-14 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {reachStatistics.map((statistic) => (
            <div key={statistic.value} className="min-w-0 px-2 py-8 text-center lg:px-8 lg:py-2">
              <dt className="text-balance font-serif text-[1.75rem] font-medium leading-tight tracking-tight sm:text-3xl">
                {statistic.value}
              </dt>
              <dd className="mt-3 text-[15px] leading-relaxed text-primary-foreground/90">
                {statistic.description}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-primary-foreground/80 lg:mt-12">
          Approximate cumulative reach includes parents offered access through participating schools, direct registrations and information-event audiences. It is not a count of unique attendees.
        </p>
      </div>
    </section>
  )
}
