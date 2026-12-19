import Link from "next/link"
import { Button } from "@/components/ui/button"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function SchoolsHero() {
  return (
    <section aria-labelledby="schools-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-12 lg:pb-10 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            FOR SCHOOLS
          </p>
          <h1
            id="schools-hero-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Practical support for parents—without another programme for staff to manage
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Give your parent community access to expert-led guidance on AI, technology and family
            life. PATI provides the programme, communications and parent support; your school
            provides the trusted connection.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild className={actionClass}>
              <Link href="#school-options">See the current offer</Link>
            </Button>
            <Button asChild variant="outline" className={actionClass}>
              <Link href="#school-partnership">See how the partnership works</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
