import { BookOpenCheck, HouseHeart, School } from "lucide-react"

const steps = [
  {
    icon: School,
    title: "School",
    text: "Shares the invitation through existing school channels",
  },
  {
    icon: BookOpenCheck,
    title: "PATI",
    text: "Provides the programme, communications and parent support",
  },
  {
    icon: HouseHeart,
    title: "Parents",
    text: "Register, participate and access recordings",
  },
]

export function SchoolsPartnership() {
  return (
    <section
      id="school-partnership"
      aria-labelledby="school-partnership-heading"
      className="scroll-mt-24 bg-background py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          A SIMPLE PARTNERSHIP
        </p>
        <h2
          id="school-partnership-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Your school provides the connection. PATI does the delivery.
        </h2>
        <ol className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="relative min-w-0 flex-1">
              <article className="h-full rounded-2xl border border-primary/20 bg-card p-5 sm:p-6">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary"
                  aria-hidden="true"
                >
                  <step.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 font-serif text-xl font-medium tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
              </article>
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-full h-8 w-px -translate-x-1/2 bg-primary/30 lg:left-full lg:top-1/2 lg:h-px lg:w-10 lg:-translate-y-1/2 lg:translate-x-0"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
