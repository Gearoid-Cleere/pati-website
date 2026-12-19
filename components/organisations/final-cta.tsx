import Link from "next/link"
import { Button } from "@/components/ui/button"

export function OrganisationsFinalCta() {
  return (
    <section aria-labelledby="organisation-close" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl min-w-0 flex-col items-start gap-6 px-6 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12 lg:py-12">
        <div className="min-w-0 max-w-xl">
          <h2 id="organisation-close" className="font-serif text-[2rem] font-normal tracking-tight sm:text-4xl">
            Ready to support the parents in your organisation?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            Establish the partnership and PATI will prepare your private participant route.
          </p>
        </div>
        <div className="flex w-full min-w-0 shrink-0 flex-col items-start gap-1 sm:max-w-sm lg:w-96">
          <Button
            asChild
            variant="secondary"
            className="h-auto min-h-12 w-full whitespace-normal bg-primary-foreground px-5 py-3 text-center text-[15px] leading-snug text-primary hover:bg-primary-foreground/90"
          >
            <Link href="/register/organisation">Register your organisation · €999.95</Link>
          </Button>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md text-[15px] text-primary-foreground/80 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            Talk to PATI
          </Link>
        </div>
      </div>
    </section>
  )
}
