const steps = [
  {
    number: "1",
    title: "Choose your partnership",
    text: "Register for the Spring offer or the complete academic-year partnership.",
  },
  {
    number: "2",
    title: "Receive your school pack",
    text: "PATI provides the programme information, communications and registration instructions.",
  },
  {
    number: "3",
    title: "Share it with your community",
    text: "Your school shares the materials. PATI manages parent registration, programme delivery, access and recordings.",
  },
]

export function SchoolsParticipation() {
  return (
    <section aria-labelledby="school-steps" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
          HOW IT WORKS
        </p>
        <h2
          id="school-steps"
          className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Three simple steps
        </h2>
        <ol className="mt-8 grid gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="min-w-0 rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <p className="text-sm font-medium tracking-[0.14em] text-accent">STEP {step.number}</p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-foreground">
          No speaker sourcing, programme administration or technology expertise is required from the
          school.
        </p>
      </div>
    </section>
  )
}
