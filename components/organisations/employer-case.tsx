import { Check } from "lucide-react"

const items = [
  "Partnership confirmation and programme overview",
  "Private organisation-specific participant route",
  "Information for introducing PATI internally",
  "Employee joining and registration instructions",
  "Direct PATI communication with registered participants",
  "Relevant programme recordings through 30 June 2027",
]

export function OrganisationsIncluded() {
  return (
    <section aria-labelledby="organisation-pack-heading" className="bg-secondary/20 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            WHAT YOUR ORGANISATION RECEIVES
          </p>
          <h2
            id="organisation-pack-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Everything your team needs to introduce PATI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            PATI confirms the partnership and prepares the private route your team shares internally.
          </p>
        </div>
        <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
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
