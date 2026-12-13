import Link from "next/link"
import { ArrowRight, BookOpenText, Globe2, type LucideIcon } from "lucide-react"

const areas: readonly {
  title: string
  text: string
  href: string
  link: string
  icon: LucideIcon
}[] = [
  {
    title: "International Advisory Council",
    text: "PATI is developing an international council to bring wider expertise and perspective to its work.",
    href: "/advisory-council",
    link: "Learn about the Council",
    icon: Globe2,
  },
  {
    title: "Research & Insights",
    text: "Explore the research, observations and practical insights informing PATI’s programmes and approach.",
    href: "/research",
    link: "Explore Research & Insights",
    icon: BookOpenText,
  },
]

export function AboutInstitutionalLinks() {
  return (
    <section aria-labelledby="about-wider-heading" className="bg-background py-6 lg:py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            THE WIDER INSTITUTE
          </p>
          <h2
            id="about-wider-heading"
            className="mt-3 text-balance font-serif text-2xl font-normal leading-tight text-foreground sm:text-3xl"
          >
            Developing PATI’s wider expertise
          </h2>
        </div>

        <ul className="mx-auto mt-5 grid max-w-4xl items-stretch gap-3 md:grid-cols-2 md:gap-6">
          {areas.map((item) => (
            <li
              key={item.href}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start gap-3 md:min-h-14">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg leading-tight text-foreground sm:text-xl">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              <Link
                href={item.href}
                className="mt-1 inline-flex min-h-11 items-center self-start rounded-md text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {item.link}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
