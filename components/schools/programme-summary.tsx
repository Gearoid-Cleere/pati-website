import Link from "next/link"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

export function SchoolsProgrammeSummary() {
  return (
    <section aria-labelledby="school-programme-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            CURRENT PROGRAMME
          </p>
          <h2
            id="school-programme-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Parenting in the Age of AI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Four live online evenings, beginning Tuesday, 19 January 2027, at 7:00pm Ireland time.
            The series helps parents understand AI and prepare children for a changing world.
            Relevant recordings remain available until 30 June 2027.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            A Full Academic Year Partnership also includes Parenting the Tech-Savvy Child. The full
            module outline is on the programme page.
          </p>
          <Link
            href={AI_PROGRAMME_PATH}
            className="mt-4 inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Explore the programme
          </Link>
        </div>
      </div>
    </section>
  )
}
