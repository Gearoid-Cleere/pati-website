import Link from "next/link"
import { MidYearSchoolAction } from "@/components/schools/mid-year-action"

export function SchoolsFinalCta({ midYearCheckoutReady }: { midYearCheckoutReady: boolean }) {
  return (
    <section aria-labelledby="school-close" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl min-w-0 flex-col items-start gap-6 px-6 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12 lg:py-14">
        <div className="min-w-0 max-w-xl">
          <h2 id="school-close" className="font-serif text-[2rem] font-normal tracking-tight sm:text-4xl">
            Ready to bring PATI to your school?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            Join the current school offer. PATI will guide your school through the next steps.
          </p>
        </div>
        <div className="flex w-full min-w-0 shrink-0 flex-col items-start gap-1 sm:max-w-sm lg:w-96">
          <MidYearSchoolAction ready={midYearCheckoutReady} tone="band" />
          <Link
            href="/register/school"
            className="inline-flex min-h-11 items-center rounded-md text-[15px] text-primary-foreground/90 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            Annual partnership registration
          </Link>
        </div>
      </div>
    </section>
  )
}
