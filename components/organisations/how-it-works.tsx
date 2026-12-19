const steps = [
  {
    number: "1",
    title: "Establish the partnership",
    text: "Register your organisation by card or request an invoice.",
  },
  {
    number: "2",
    title: "Receive the private route",
    text: "PATI prepares the organisation-specific route and the information needed to introduce it internally.",
  },
  {
    number: "3",
    title: "Share it with your people",
    text: "Employees choose whether to participate, while PATI manages their registration, communication and programme access.",
  },
]

export function OrganisationsHowItWorks() {
  return (
    <section aria-labelledby="organisation-steps-heading" className="bg-secondary py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          HOW IT WORKS
        </p>
        <h2
          id="organisation-steps-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Straightforward for your organisation
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Establish the partnership, receive the private route, and share it with your people.
        </p>
        <ol className="mt-6 grid items-stretch gap-4 lg:mt-8 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex h-full min-w-0 gap-4 rounded-2xl border border-primary/20 bg-card p-5 lg:flex-col lg:p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-lg text-primary-foreground">
                {step.number}
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-medium tracking-tight text-foreground lg:mt-4">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
