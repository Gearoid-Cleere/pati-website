import Link from "next/link"
import { ArrowRight, Building2, HouseHeart, School, type LucideIcon } from "lucide-react"

const pathways: readonly {
  label: string
  title: string
  text: string
  href: string
  link: string
  icon: LucideIcon
}[] = [
  {
    label: "For parents",
    title: "Parents",
    text: "Practical guidance that helps parents understand technology, set boundaries and support their children with confidence.",
    href: "/parents",
    link: "Explore support for parents",
    icon: HouseHeart,
  },
  {
    label: "For schools",
    title: "Schools",
    text: "A shared, practical approach that helps school communities support parents without creating another programme for staff to manage.",
    href: "/schools",
    link: "Explore support for schools",
    icon: School,
  },
  {
    label: "For organisations",
    title: "Organisations",
    text: "An expert-led wellbeing benefit that gives working parents practical support for family life in a changing digital world.",
    href: "/organisations",
    link: "Explore workplace support",
    icon: Building2,
  },
]

const textLink =
  "inline-flex min-h-11 items-center self-start rounded-md text-[15px] font-medium leading-snug underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"

export function AboutExploreCta() {
  return (
    <section aria-labelledby="about-explore-heading" className="bg-secondary/30 py-6 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            FIND YOUR ROUTE
          </p>
          <h2
            id="about-explore-heading"
            className="mt-2 text-balance font-serif text-3xl font-normal leading-tight text-foreground lg:mt-4 lg:text-4xl"
          >
            Support for families, wherever you meet them
          </h2>
          <p className="mt-2 text-sm leading-snug text-muted-foreground lg:mt-4 lg:text-lg lg:leading-relaxed">
            PATI works with parents directly and through the schools and organisations that form
            part of family life.
          </p>
        </div>

        <ul className="mt-5 grid gap-3 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {pathways.map((item) => (
            <li
              key={item.href}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">
                    {item.label}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl leading-tight text-foreground">{item.title}</h3>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              <Link
                href={item.href}
                className={`${textLink} mt-2 text-primary focus-visible:ring-ring group-hover:underline lg:mt-4`}
              >
                <span>
                  {item.link}
                  <ArrowRight className="ml-1.5 inline-block h-4 w-4 align-[-2px]" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-3 rounded-2xl bg-primary px-6 py-4 text-primary-foreground shadow-sm lg:mt-6 lg:px-8 lg:py-7">
          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-primary-foreground/80 sm:tracking-[0.18em]">
                CURRENT PROGRAMME
              </p>
              <h3 className="mt-1 font-serif text-2xl font-normal leading-tight lg:mt-2 lg:text-3xl">
                Parenting in the Age of AI
              </h3>
              <p className="mt-1 text-sm leading-snug text-primary-foreground/90 lg:mt-2 lg:text-base lg:leading-relaxed">
                Four live online evenings helping parents understand how AI is changing childhood,
                education, trust, privacy and the future of work.
              </p>
            </div>
            <Link
              href="/programme/parenting-in-the-age-of-ai"
              className={`${textLink} shrink-0 whitespace-nowrap text-primary-foreground focus-visible:ring-primary-foreground focus-visible:ring-offset-primary`}
            >
              <span>
                Explore the programme
                <ArrowRight className="ml-1.5 inline-block h-4 w-4 align-[-2px]" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        <p className="mx-auto mt-4 max-w-3xl border-t border-border pt-3 text-center text-sm leading-snug text-muted-foreground lg:mt-8 lg:pt-6 lg:leading-relaxed">
          The Parenting and Technology Institute continues to grow as a trusted platform for
          families, schools and organisations seeking clarity, support and practical guidance in a
          rapidly changing digital world.
        </p>
      </div>
    </section>
  )
}
