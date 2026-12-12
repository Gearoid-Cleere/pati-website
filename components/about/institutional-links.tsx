import Link from "next/link"
import { Button } from "@/components/ui/button"

const links = [
  {
    title: "Leadership",
    description:
      "Meet the Institute’s leadership and read how clinical expertise and programme development shape PATI’s work.",
    href: "/leadership",
    cta: "View leadership",
  },
  {
    title: "Advisory Council",
    description:
      "PATI is establishing an International Advisory Council progressively. Confirmed members will be published as appointments are completed.",
    href: "/advisory-council",
    cta: "About the Council",
  },
  {
    title: "Research & Insights",
    description:
      "Explore research and insights that help parents, schools and organisations respond to childhood in a digital environment.",
    href: "/research",
    cta: "View research",
  },
] as const

export function AboutInstitutionalLinks() {
  return (
    <section aria-labelledby="about-institutional-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <h2 id="about-institutional-heading" className="sr-only">
          Leadership, Advisory Council and Research
        </h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {links.map((item) => (
            <li
              key={item.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <Button asChild variant="outline" className="mt-6 h-11 w-full text-[15px] sm:w-auto">
                <Link href={item.href}>{item.cta}</Link>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}