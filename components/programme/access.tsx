import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const included = [
  "Parenting the Tech-Savvy Child recordings",
  "Four Parenting in the Age of AI live evenings",
  "Spring programme recordings",
  "Relevant access through 30 June 2027",
]

export function ProgrammeAccess() {
  return (
    <section
      id="access"
      aria-labelledby="tech-savvy-access-heading"
      className="scroll-mt-24 bg-secondary/20 py-8 lg:py-14 xl:py-[4.5rem]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            AVAILABLE NOW
          </p>
          <h2
            id="tech-savvy-access-heading"
            className="mt-3 text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Access the foundational programme through PATI’s current participant bundle
          </h2>
          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            <p>The original live series has concluded.</p>
            <p>
              Parenting the Tech-Savvy Child remains available as programme recordings. The
              recordings form part of the current Parenting in the Age of AI participant bundle.
            </p>
            <p>
              The bundle also includes the four live Parenting in the Age of AI evenings and the
              Spring programme recordings. Relevant access continues until 30 June 2027.
            </p>
          </div>
        </div>
        <div className="mt-5 max-w-3xl rounded-2xl border border-primary/20 bg-card p-4 sm:p-5">
          <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
            Current participant bundle
          </h3>
          <ul className="mt-3 grid gap-2 md:grid-cols-2 md:gap-x-6 md:gap-y-2">
            {included.map((item) => (
              <li key={item} className="flex min-w-0 gap-2.5 text-[15px] leading-relaxed text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"
          >
            <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
          </Button>
          <Link
            href="/parents"
            className="inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            See the ways parents can join
          </Link>
        </div>
      </div>
    </section>
  )
}
