import { BookOpenCheck, ClipboardCheck, HouseHeart } from "lucide-react"

const points = [
  {
    icon: HouseHeart,
    title: "Practical family support",
    text: "Help working parents navigate AI, technology, boundaries and online family life with greater confidence.",
  },
  {
    icon: BookOpenCheck,
    title: "Expert-led guidance",
    text: "Give employees access to structured parent education led by an experienced family psychotherapist.",
  },
  {
    icon: ClipboardCheck,
    title: "Straightforward for your team",
    text: "Introduce one private participant route while PATI manages registration, communication, delivery and recordings.",
  },
]

export function OrganisationsValue() {
  return (
    <section aria-labelledby="organisation-value-heading" className="bg-secondary py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          WHY OFFER PATI?
        </p>
        <h2
          id="organisation-value-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          A meaningful benefit for employees who are parents
        </h2>
        <ul className="mt-6 grid gap-5 lg:grid-cols-3 lg:gap-8">
          {points.map((point) => (
            <li key={point.title} className="flex min-w-0 gap-4 lg:flex-col lg:gap-0">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <point.icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-medium tracking-tight text-foreground lg:mt-3">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{point.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
