const sessions = [
  {
    date: "Tuesday, 29 September 2026",
    modules: ["The Age of Technology", "Boundaries"],
  },
  {
    date: "Tuesday, 13 October 2026",
    modules: ["Gaming", "Pornography"],
  },
  {
    date: "Tuesday, 20 October 2026",
    modules: ["Bullying", "Social Media & Anxiety"],
  },
  {
    date: "Tuesday, 3 November 2026",
    modules: ["Technology & Devices", "Thriving as a Family"],
  },
]

export function ProgrammeStructure() {
  return (
    <section aria-labelledby="tech-savvy-schedule-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            AUTUMN 2026 DELIVERY
          </p>
          <h2
            id="tech-savvy-schedule-heading"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Four live online sessions
          </h2>
          <p className="mt-3 text-sm font-medium tracking-[0.14em] text-foreground">Completed</p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            These four live online sessions were delivered in Autumn 2026. Each session covered two
            modules.
          </p>
        </div>
        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {sessions.map((session, index) => (
            <li key={session.date} className="min-w-0 rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <p className="text-sm font-medium tracking-[0.14em] text-accent">Session {index + 1}</p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
                {session.date}
              </h3>
              <ul className="mt-4 space-y-2">
                {session.modules.map((module) => (
                  <li key={module} className="text-[15px] leading-relaxed text-muted-foreground">
                    {module}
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
