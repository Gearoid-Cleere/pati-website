const steps = [
  {
    number: "1",
    title: "Choose your route",
    text: "Join through a participating school or workplace, or register independently if neither is participating.",
  },
  {
    number: "2",
    title: "Complete your registration",
    text: "Use the registration option that applies to you. Workplace participants use the private link supplied by their organisation.",
  },
  {
    number: "3",
    title: "Receive your access information",
    text: "PATI sends the information needed to join the live evenings and access the relevant recordings.",
  },
]

export function ParentsSteps() {
  return (
    <section aria-labelledby="parents-steps-heading" className="bg-secondary py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
          HOW IT WORKS
        </p>
        <h2
          id="parents-steps-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Joining is straightforward
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Choose the route that applies to you, complete your registration, and PATI will send the
          information you need to join.
        </p>
        <ol className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex min-w-0 flex-col rounded-2xl border border-primary/20 bg-card p-5 shadow-sm sm:p-6"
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
