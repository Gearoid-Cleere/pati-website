const steps = [
  {
    number: "1",
    title: "Register your organisation",
    text: "Pay by card or request an invoice for the €999.95 Annual Organisation Partnership.",
  },
  {
    number: "2",
    title: "Receive your private invitation",
    text: "Once registration and payment or approval are confirmed, PATI prepares the organisation-specific employee link and sharing materials.",
  },
  {
    number: "3",
    title: "Share it internally",
    text: "Your organisation shares the invitation. Participating parents register for €24.95 and PATI manages the rest.",
  },
]

export function OrganisationsHowItWorks() {
  return (
    <section aria-labelledby="organisation-steps-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            HOW IT WORKS
          </p>
          <h2
            id="organisation-steps-heading"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Three simple steps
          </h2>
        </div>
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
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-foreground">
          No programme design, speaker sourcing, participant-payment collection or technology
          expertise is required from your organisation.
        </p>
      </div>
    </section>
  )
}
