const patiManages = [
  "Programme design and expert delivery",
  "Parent registration and payment",
  "Live-session access",
  "Programme recordings",
  "Participant communications",
  "Ready-to-share school communications",
  "Parent resources",
  "Feedback collection",
]

const schoolProvides = [
  "Nominates a school contact",
  "Shares the supplied communications",
  "Encourages eligible staff to register",
  "Helps parents identify the correct school-access route",
  "May use the Parents’ Association and Board materials internally",
]

export function SchoolsAdministration() {
  return (
    <section aria-labelledby="school-administration" className="bg-secondary/20 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="school-administration"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Substantial support for parents. Minimal administration for the school.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            PATI equips schools with expert programmes, practical family resources and
            ready-to-share communications—helping the entire school community develop a more
            informed and consistent approach to childhood, technology and AI.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="min-w-0 rounded-2xl border border-border/60 bg-card p-7 sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-foreground">PATI manages</h3>
            <ul className="mt-6 space-y-3">
              {patiManages.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 rounded-2xl border border-border/60 bg-card p-7 sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-foreground">The school</h3>
            <ul className="mt-6 space-y-3">
              {schoolProvides.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 max-w-3xl space-y-4">
          <p className="text-lg leading-relaxed text-foreground">
            PATI creates and delivers the education, resources and parent communications. Your
            school provides the trusted connection to its community.
          </p>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            The school does not need to develop the content, collect parent payments or manage
            programme access.
          </p>
        </div>
      </div>
    </section>
  )
}
