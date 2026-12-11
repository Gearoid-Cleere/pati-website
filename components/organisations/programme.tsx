import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  {
    title: "Autumn programme recordings",
    text: "Watch Parenting the Tech-Savvy Child on demand.",
  },
  {
    title: "Four live AI evenings",
    text: "Join the complete Parenting in the Age of AI series.",
  },
  {
    title: "Spring programme recordings",
    text: "Catch up or revisit the sessions as recordings become available.",
  },
  {
    title: "Access through 30 June 2027",
    text: "Continue using the relevant programme recordings after the live series.",
  },
]

export function OrganisationsProgramme() {
  return (
    <section
      aria-labelledby="organisation-parents-heading"
      className="bg-primary py-12 text-primary-foreground lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground sm:tracking-[0.18em]">
            FOR PARTICIPATING PARENTS
          </p>
          <h2
            id="organisation-parents-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight sm:text-4xl"
          >
            One registration. Two programmes. Access through June 2027.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground sm:text-lg">
            The €24.95 participant registration includes both programmes, with the relevant
            recordings available until 30 June 2027.
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10">
          {benefits.map((benefit) => (
            <li
              key={benefit.title}
              className="flex min-w-0 gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-5 sm:p-6"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15"
                aria-hidden="true"
              >
                <Check className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-medium tracking-tight">{benefit.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-primary-foreground/90">
                  {benefit.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button
            asChild
            variant="secondary"
            className="h-11 bg-primary-foreground px-6 text-[15px] text-primary hover:bg-primary-foreground/90"
          >
            <Link href="/programme/parenting-in-the-age-of-ai">Explore Parenting in the Age of AI</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
