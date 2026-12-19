const steps = [
  {
    number: "1",
    title: "Register your school",
    text: "Choose the partnership that applies to your school and pay by card or request an invoice.",
  },
  {
    number: "2",
    title: "Share the invitation",
    text: "Use the information provided by PATI to invite parents and eligible staff.",
  },
  {
    number: "3",
    title: "PATI delivers the programme",
    text: "PATI manages participant registration, programme access, delivery and recordings.",
  },
]

export function SchoolsParticipation() {
  return (
    <section aria-labelledby="school-steps" className="bg-secondary py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          HOW IT WORKS
        </p>
        <h2
          id="school-steps"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Joining your school is straightforward
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Register your school, share the invitation, and PATI will deliver the programme.
        </p>
        <ol className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/20 bg-card p-5 shadow-sm sm:p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-serif text-lg text-primary-foreground">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-medium tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
