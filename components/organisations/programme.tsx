import Link from "next/link"
import { Button } from "@/components/ui/button"

const entitlement = [
  "Autumn Parenting the Tech-Savvy Child recordings",
  "Four live Parenting in the Age of AI evenings",
  "Spring programme recordings",
  "Relevant access until 30 June 2027",
]

export function OrganisationsProgramme() {
  return (
    <section aria-labelledby="organisation-parents-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            FOR PARTICIPATING PARENTS
          </p>
          <h2
            id="organisation-parents-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Practical support for parenting in a changing digital world
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            The <span className="whitespace-nowrap">€24.95</span> participant registration includes:
          </p>
          <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-foreground">
            {entitlement.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-6">
            <Button asChild variant="outline" className="h-11 px-6 text-[15px]">
              <Link href="/programme/parenting-in-the-age-of-ai">Explore Parenting in the Age of AI</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
