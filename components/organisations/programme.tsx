import Link from "next/link"
import { Check } from "lucide-react"

const benefits = [
  "Parenting the Tech-Savvy Child recordings",
  "Four live Parenting in the Age of AI evenings",
  "Spring programme recordings",
  "Relevant access through 30 June 2027",
]

export function OrganisationsProgramme() {
  return (
    <section
      aria-labelledby="organisation-parents-heading"
      className="bg-primary py-10 text-primary-foreground lg:py-12"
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
        </div>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex min-w-0 gap-3 text-[15px] leading-relaxed">
              <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/programme/parenting-in-the-age-of-ai"
          className="mt-6 inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-primary-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          Explore Parenting in the Age of AI
        </Link>
      </div>
    </section>
  )
}
