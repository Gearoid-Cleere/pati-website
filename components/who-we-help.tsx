import Link from "next/link"
import { ArrowRight, Building2, HouseHeart, School, type LucideIcon } from "lucide-react"

const pathways: readonly {
  title: string
  text: string
  href: string
  link: string
  icon: LucideIcon
}[] = [
  {
    title: "Parents",
    text: "Practical guidance that helps parents understand technology, set boundaries and support their children with greater confidence.",
    href: "/parents",
    link: "Support for parents",
    icon: HouseHeart,
  },
  {
    title: "Schools",
    text: "Expert parent education for school communities—without another programme for staff to create or manage.",
    href: "/schools",
    link: "Partnerships for schools",
    icon: School,
  },
  {
    title: "Organisations",
    text: "A practical, expert-led parenting benefit for employees, with PATI managing the participant journey.",
    href: "/organisations",
    link: "Partnerships for organisations",
    icon: Building2,
  },
]

export function WhoWeHelp() {
  return (
    <section
      id="who-we-help"
      aria-labelledby="who-we-help-heading"
      className="scroll-mt-24 bg-secondary/20 py-8 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            WHO WE HELP
          </p>
          <h2
            id="who-we-help-heading"
            className="mt-3 text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Practical support, wherever families meet technology
          </h2>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 lg:mt-8 lg:grid-cols-3 lg:gap-6">
          {pathways.map((item) => (
            <li
              key={item.href}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-border bg-card p-5 lg:p-6"
            >
              <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                {item.text}
              </p>
              <Link
                href={item.href}
                className="mt-4 inline-flex min-h-11 items-center self-start rounded-md text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
