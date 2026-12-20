import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function Hero() {
  return (
    <section aria-labelledby="home-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-6 pt-8 sm:px-8 lg:px-12 lg:pb-10 lg:pt-12">
        <div className="grid items-stretch gap-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-6 lg:gap-8">
          <div className="flex min-w-0 flex-col justify-center">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              PARENTING AND TECHNOLOGY INSTITUTE
            </p>
            <h1
              id="home-hero-heading"
              className="mt-3 text-balance font-serif text-[1.85rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:mt-4 lg:text-[3.25rem]"
            >
              Practical support for parenting in a changing digital world
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-4">
              PATI helps parents, schools and organisations navigate technology, AI and family life
              through expert-led programmes, research and practical guidance.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-6">
              <Button asChild className={actionClass}>
                <Link href={AI_PROGRAMME_PATH}>Explore the current programme</Link>
              </Button>
              <Button asChild variant="outline" className={actionClass}>
                <Link href="#who-we-help">Find your route</Link>
              </Button>
            </div>
          </div>

          <aside
            aria-labelledby="home-current-programme-heading"
            className="flex min-w-0 flex-col justify-center rounded-2xl bg-primary px-5 py-5 text-primary-foreground sm:px-8 sm:py-7"
          >
            <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground/80 sm:tracking-[0.18em]">
              CURRENT LIVE PROGRAMME
            </p>
            <h2
              id="home-current-programme-heading"
              className="mt-2 text-balance font-serif text-[1.65rem] font-normal leading-tight tracking-tight sm:text-3xl lg:mt-3"
            >
              Parenting in the Age of AI
            </h2>
            <p className="mt-2 text-sm font-medium tracking-[0.14em] text-primary-foreground/80 lg:mt-3">
              4 weeks · 8 modules
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-primary-foreground/90 lg:mt-3">
              Four Tuesday evenings · 19 January–9 February 2027 · 7:00pm Ireland time
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/90 lg:mt-4">
              Practical, expert-led guidance helping parents understand AI and prepare children for a
              changing world.
            </p>
            <div className="mt-5 lg:mt-6">
              <Button
                asChild
                variant="secondary"
                className={`${actionClass} bg-primary-foreground text-primary hover:bg-primary-foreground/90`}
              >
                <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
