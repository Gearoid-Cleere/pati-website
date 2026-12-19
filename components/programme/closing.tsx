import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function ProgrammeClosing() {
  return (
    <section
      aria-labelledby="tech-savvy-closing-heading"
      className="bg-secondary py-10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            CURRENT LIVE PROGRAMME
          </p>
          <h2
            id="tech-savvy-closing-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Continue with Parenting in the Age of AI
          </h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Parenting in the Age of AI builds on PATI’s foundational work supporting parents
              through technology, digital family life and changing childhood.
            </p>
            <p>
              Access to Parenting the Tech-Savvy Child recordings is included in the current
              participant bundle.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild className={actionClass}>
              <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
            </Button>
            <Link
              href="#modules"
              className="inline-flex min-h-12 items-center justify-center rounded-md px-1 text-center text-[15px] font-medium leading-snug text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Review the Tech-Savvy modules
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
