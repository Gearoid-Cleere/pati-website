import { BookOpenCheck, Building2, HouseHeart } from "lucide-react"

const steps = [
  {
    icon: Building2,
    title: "Organisation",
    text: "Establishes the partnership and shares the private route",
  },
  {
    icon: BookOpenCheck,
    title: "PATI",
    text: "Manages registration, communication and programme delivery",
  },
  {
    icon: HouseHeart,
    title: "Employee parents",
    text: "Choose whether to participate and register directly",
  },
]

export function OrganisationsPartnershipVisual() {
  return (
    <section
      aria-labelledby="organisation-visual-heading"
      className="bg-background py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          A SIMPLE PARTNERSHIP
        </p>
        <h2
          id="organisation-visual-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Your organisation introduces the benefit. PATI manages the participant journey.
        </h2>
        <ol className="mt-6 flex flex-col gap-5 lg:mt-8 lg:flex-row lg:items-stretch lg:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="relative min-w-0 flex-1">
              <article className="flex h-full gap-4 rounded-2xl border border-primary/20 bg-card p-4 lg:flex-col lg:p-5">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                  aria-hidden="true"
                >
                  <step.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-xl font-medium tracking-tight text-foreground lg:mt-3">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground lg:mt-2">{step.text}</p>
                </div>
              </article>
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-full h-5 w-px -translate-x-1/2 bg-primary/30 lg:left-full lg:top-1/2 lg:h-px lg:w-10 lg:-translate-y-1/2 lg:translate-x-0"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
