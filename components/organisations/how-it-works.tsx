const steps = [
  {
    number: "1",
    title: "Register your organisation",
    text: "Pay €999.95 by card or request an invoice for the Organisation Partnership.",
  },
  {
    number: "2",
    title: "Receive your private access route",
    text: "Once payment or approval is confirmed, PATI prepares your organisation-specific registration link and the information your team needs to introduce it internally.",
  },
  {
    number: "3",
    title: "Share it with your people",
    text: "Participating employee parents register for €24.95, and PATI manages their joining information, programme access and recordings.",
  },
]

export function OrganisationsHowItWorks() {
  return (
    <section aria-labelledby="organisation-steps-heading" className="bg-secondary py-12 lg:py-16">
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
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Establish the partnership, share the private route with your people, and PATI manages the
          participant journey.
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
