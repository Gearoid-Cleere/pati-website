import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const points = [
  "The Autumn 2026 live series has concluded.",
  "Its recordings form part of the current Parenting in the Age of AI participant bundle.",
  "That bundle also includes the four live Parenting in the Age of AI evenings and the Spring programme recordings.",
  "Relevant access continues until 30 June 2027.",
]

export function ProgrammeAccess() {
  return (
    <section aria-labelledby="tech-savvy-access-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            RECORDING ACCESS
          </p>
          <h2
            id="tech-savvy-access-heading"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Accessing Parenting the Tech-Savvy Child now
          </h2>
          <ul className="mt-6 space-y-2">
            {points.map((point) => (
              <li key={point} className="text-[15px] leading-relaxed text-foreground">
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
            The price and registration route depend on whether a parent joins independently, through
            a participating school or through a workplace invitation.
          </p>
          <div className="mt-6">
            <Button
              asChild
              className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"
            >
              <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
