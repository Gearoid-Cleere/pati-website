import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function ProgrammeFinalCta() {
  return (
    <section aria-labelledby="tech-savvy-close" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="max-w-xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground/80">
            CURRENT LIVE PROGRAMME
          </p>
          <h2
            id="tech-savvy-close"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight sm:text-4xl"
          >
            Continue with Parenting in the Age of AI
          </h2>
          <p className="mt-3 text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            The current programme builds on PATI’s work supporting parents through changing
            technology and digital family life.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              variant="secondary"
              className={`${actionClass} bg-primary-foreground text-primary hover:bg-primary-foreground/90`}
            >
              <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
            </Button>
            <Link
              href="#modules"
              className="inline-flex h-auto min-h-12 items-center justify-center px-1 text-center text-[15px] font-medium leading-snug text-primary-foreground underline-offset-4 hover:underline"
            >
              Explore the Tech-Savvy modules
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
