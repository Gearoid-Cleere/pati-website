const steps = [
  {
    number: "1",
    title: "Choose your route",
    text: "Select independent, participating-school or workplace access.",
  },
  {
    number: "2",
    title: "Register with PATI",
    text: "Complete the appropriate registration. Workplace participants use the private invitation supplied by their organisation.",
  },
  {
    number: "3",
    title: "Receive your joining information",
    text: "PATI provides the programme information and instructions needed to join the live evenings and access the relevant recordings.",
  },
]

export function ParentsSteps() {
  return (
    <section aria-labelledby="parents-steps-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <h2
          id="parents-steps-heading"
          className="max-w-3xl font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Joining is straightforward
        </h2>
        <ol className="mt-8 grid gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="min-w-0 rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <p className="font-serif text-2xl font-normal text-primary">{step.number}</p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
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
