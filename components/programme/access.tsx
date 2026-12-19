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
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_auto] lg:items-stretch lg:gap-x-10 lg:gap-y-6">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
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
          <div className="flex min-w-0 flex-col justify-center rounded-2xl border border-primary/20 bg-card p-4 sm:p-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-6">
            <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
              Current participant bundle
            </h3>
            <ul className="mt-3 grid gap-2 md:grid-cols-2 md:gap-3">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex min-w-0 items-start gap-2.5 rounded-xl border border-primary/15 bg-secondary/40 px-3 py-2 text-[15px] leading-relaxed text-foreground"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:col-start-1 lg:row-start-2 lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <Button
              asChild
              className="h-auto min-h-12 w-full shrink-0 whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"
            >
              <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
            </Button>
            <Link
              href="/parents"
              className="inline-flex min-h-11 shrink-0 items-center rounded-md text-[15px] font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              See the ways parents can join
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
