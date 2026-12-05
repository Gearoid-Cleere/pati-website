import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SchoolsFinalCta() {
  return (
    <section aria-labelledby="school-close" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl min-w-0 flex-col items-start gap-8 px-6 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
        <div className="min-w-0 max-w-3xl">
          <p className="text-sm font-medium tracking-[0.22em] text-primary-foreground/80">FOR SCHOOLS</p>
          <h2
            id="school-close"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight sm:text-4xl"
          >
            Bring the partnership to your school
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/90">
            PATI creates and delivers the education, resources and parent communications. Your
            school provides the trusted connection to its community.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-primary-foreground/80">
            A school that already holds the Annual School Partnership is entitled to January and
            must not purchase January School Programme Access separately.
          </p>
        </div>
        <div className="flex w-full min-w-0 shrink-0 flex-col gap-3 sm:max-w-sm lg:w-80">
          <Button
            asChild
            variant="secondary"
            className="h-auto min-h-12 w-full whitespace-normal bg-primary-foreground px-5 py-3 text-center text-[15px] leading-snug text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground"
          >
            <Link href="/register/school">
              Start the Annual School Partnership <span className="whitespace-nowrap">· €499.95</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-auto min-h-12 w-full whitespace-normal border-primary-foreground/40 bg-transparent px-5 py-3 text-center text-[15px] leading-snug text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:ring-primary-foreground"
          >
            <Link href="/register/ai/school">
              Start January School Programme Access <span className="whitespace-nowrap">· €199.95</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
