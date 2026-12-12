import Link from "next/link"
import { Button } from "@/components/ui/button"

const pathways = [
  {
    label: "For Parents",
    href: "/parents",
    description:
      "Practical programmes that help parents set boundaries, understand behaviour and support their children with confidence.",
  },
  {
    label: "For Schools",
    href: "/schools",
    description:
      "Structured programmes that support school communities with clear communication and manageable administration.",
  },
  {
    label: "For Organisations",
    href: "/organisations",
    description:
      "Employee wellbeing support for people navigating parenting in a digital world.",
  },
  {
    label: "Parenting in the Age of AI",
    href: "/programme/parenting-in-the-age-of-ai",
    description: "Expert-led programme focused on AI, platforms and decisions families face now.",
  },
] as const

export function AboutExploreCta() {
  return (
    <section aria-labelledby="about-explore-heading" className="bg-secondary/30 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <h2
          id="about-explore-heading"
          className="text-center font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
        >
          Explore how PATI works
        </h2>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2">
          {pathways.map((item) => (
            <li
              key={item.href}
              className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm"
            >
              <h3 className="font-medium text-foreground">{item.label}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <Button asChild className="mt-4 h-11 w-full text-[15px] sm:w-auto">
                <Link href={item.href}>{item.label}</Link>
              </Button>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
          The Parenting and Technology Institute continues to grow as a trusted platform for
          families, schools and organisations seeking clarity, support and practical guidance in a
          rapidly changing digital world.
        </p>
      </div>
    </section>
  )
}