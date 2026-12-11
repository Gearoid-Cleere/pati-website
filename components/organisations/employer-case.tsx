import { Check } from "lucide-react"

const groups = [
  {
    title: "Organisation launch information",
    items: [
      "Both programmes: Parenting the Tech-Savvy Child and Parenting in the Age of AI",
      "A private organisation-specific participant link, prepared after payment or approval",
      "Employee registration through that link",
    ],
  },
  {
    title: "What your organisation shares",
    items: [
      "One private participant link for your organisation",
      "Your team shares that link through its own internal channels",
      "Each employee chooses whether to register",
    ],
  },
  {
    title: "Managed participant journey",
    items: [
      "Individual registration and payment with PATI",
      "Joining information, sent directly to registered participants",
      "Relevant programme recordings through 30 June 2027",
    ],
  },
]

export function OrganisationsIncluded() {
  return (
    <section aria-labelledby="organisation-pack-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            WHAT YOUR ORGANISATION RECEIVES
          </p>
          <h2
            id="organisation-pack-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Everything ready to introduce the partnership
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            PATI confirms the partnership and prepares the private registration route your team
            shares internally.
          </p>
        </div>
        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
          {groups.map((group) => (
            <article
              key={group.title}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/20 bg-card p-5 shadow-sm sm:p-6"
            >
              <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
