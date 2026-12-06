import Link from "next/link"
import { Button } from "@/components/ui/button"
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
            Choose the partnership that applies to your school and PATI will guide you through the
            next steps.
          </p>
        </div>
        <div className="flex w-full min-w-0 shrink-0 flex-col gap-3 sm:max-w-sm lg:w-96">
          <MidYearSchoolAction ready={midYearCheckoutReady} tone="band" />
          <Button
            asChild
            variant="secondary"
            className="h-auto min-h-12 w-full whitespace-normal bg-primary-foreground px-5 py-3 text-center text-[15px] leading-snug text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground"
          >
            <Link href="/register/school">
              Start the Full Academic Year Partnership{" "}
              <span className="whitespace-nowrap">· €499.95</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
