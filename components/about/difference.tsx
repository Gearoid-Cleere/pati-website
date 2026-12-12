import { BookOpenCheck, HouseHeart, RefreshCw, SlidersHorizontal, type LucideIcon } from "lucide-react"

const principles: readonly {
  title: string
  text: string
  icon: LucideIcon
}[] = [
  {
    title: "Accessible",
    text: "Complex digital issues are explained clearly and in manageable steps.",
    icon: BookOpenCheck,
  },
  {
    title: "Current",
    text: "PATI’s programmes respond to the technologies, platforms and AI tools shaping family life now.",
    icon: RefreshCw,
  },
  {
    title: "Practical",
    text: "The work goes into the detail of apps, features, parental controls, boundaries and decisions parents encounter at home.",
    icon: SlidersHorizontal,
  },
  {
    title: "Grounded in family life",
    text: "PATI is led by parents as well as specialists. Its work reflects the realities, uncertainties and decisions families face every day.",
    icon: HouseHeart,
  },
]

export function AboutDifference() {
  return (
    <section aria-labelledby="about-difference-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            OUR DIFFERENCE
          </p>
          <h2
            id="about-difference-heading"
            className="mt-4 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
          >
            Less fear. More understanding. Practical action.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Parents do not need more alarming headlines or abstract advice. They need clear
            explanations, practical learning and the confidence to engage.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:gap-8">
          {principles.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 text-left shadow-sm"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="h-5 w-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.text}
              </p>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-foreground sm:text-lg">
          Most digital tools and features can be understood when they are broken down into
          meaningful, manageable steps.
        </p>
      </div>
    </section>
  )
}