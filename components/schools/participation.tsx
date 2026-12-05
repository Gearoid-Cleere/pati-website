const steps = [
  {
    number: "01",
    title: "Choose the school route",
    description:
      "The school selects the Full Academic Year Partnership or the Mid-Year School Partnership for Academic Year 2026/27. A Full Academic Year Partner school does not purchase the Mid-Year School Partnership. Full academic year registration is available now. Mid-year registration is being prepared.",
  },
  {
    number: "02",
    title: "Nominate a school contact",
    description:
      "One contact receives the communications and registration pack and is PATI’s route into the school.",
  },
  {
    number: "03",
    title: "Share the supplied communications",
    description:
      "The school shares PATI’s materials through its existing channels and helps parents identify the correct school-access route. Eligible staff are encouraged to register.",
  },
  {
    number: "04",
    title: "Parents and staff register directly",
    description:
      "Parents register and pay PATI directly at €14.95. Eligible teachers and staff register directly. The school does not collect parent payments.",
  },
  {
    number: "05",
    title: "PATI delivers participation",
    description:
      "PATI delivers the live sessions, manages access for registered participants, provides the recordings they are entitled to, and communicates with them directly.",
  },
]

export function SchoolsParticipation() {
  return (
    <section aria-labelledby="school-participation" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="school-participation"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            How participation works
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            The school makes the partnership decision and shares the invitation. PATI takes
            registration, payment, access and delivery from there.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-10">
          {steps.map((step) => (
            <li key={step.number} className="flex min-w-0 gap-5">
              <p className="w-10 shrink-0 font-serif text-2xl font-normal leading-none tracking-tight text-primary">
                {step.number}
              </p>
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-medium text-foreground">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
