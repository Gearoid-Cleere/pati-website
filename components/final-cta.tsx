import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-6 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function FinalCta() {
  return (
    <section aria-labelledby="registration-open" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl min-w-0 flex-col items-start gap-6 px-6 py-10 sm:px-8 lg:px-12 lg:py-12 xl:flex-row xl:items-center xl:justify-between xl:gap-12">
        <div className="min-w-0 max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground/80 sm:tracking-[0.18em]">
            REGISTRATION IS OPEN
          </p>
          <h2
            id="registration-open"
            className="mt-3 font-serif text-[1.75rem] font-normal tracking-tight sm:text-4xl"
          >
            Join Parenting in the Age of AI
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg lg:mt-4">
            Choose the route that applies to you—through a participating school, through your
            workplace or independently.
          </p>
        </div>
        <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Button
            asChild
            variant="secondary"
            className={`${actionClass} bg-primary-foreground text-primary hover:bg-primary-foreground/90`}
          >
            <a href="#access">Choose how to join</a>
          </Button>
          <Button
            asChild
            variant="outline"
            className={`${actionClass} border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground`}
          >
            <Link href={AI_PROGRAMME_PATH}>Explore the programme</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
