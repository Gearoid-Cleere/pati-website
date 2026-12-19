import { Check } from "lucide-react"

const items = [
  "Programme overview and four-evening schedule",
  "Parent registration link",
  "Eligible teacher and staff registration link",
  "Ready-written communications for your parent community",
  "Registration instructions parents can follow",
  "Materials the school shares through its own channels",
  "Registration confirmation",
  "Live-session access, sent directly to registered participants",
  "Direct PATI communication with registered parents",
  "Relevant programme recordings through 30 June 2027",
]

export function SchoolsIncluded() {
  return (
    <section id="included" aria-labelledby="school-pack-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            WHAT YOUR SCHOOL RECEIVES
          </p>
          <h2
            id="school-pack-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Everything your school needs to introduce PATI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            PATI provides the practical information and ready-written communications your school
            needs to introduce the programme and share access with parents and staff.
          </p>
        </div>
        <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
