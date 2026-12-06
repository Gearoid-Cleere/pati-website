import Link from "next/link"
import { Button } from "@/components/ui/button"

export function OrganisationsFinalCta() {
  return (
    <section aria-labelledby="organisation-close" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="max-w-xl">
          <h2 id="organisation-close" className="font-serif text-[2rem] font-normal tracking-tight sm:text-4xl">
            Ready to support the parents in your organisation?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            Register your organisation once and PATI will guide you through the employee invitation
            and programme rollout.
          </p>
          <div className="mt-6">
            <Button
              asChild
              variant="secondary"
              className="h-auto min-h-12 w-full whitespace-normal bg-primary-foreground px-5 py-3 text-center text-[15px] leading-snug text-primary hover:bg-primary-foreground/90 sm:w-auto"
            >
              <Link href="/register/organisation">
                Register your organisation <span className="whitespace-nowrap">· €999.95</span>
              </Link>
            </Button>
            <p className="mt-4 text-[15px] text-primary-foreground/90">
              <Link href="/contact" className="font-medium text-primary-foreground underline-offset-4 hover:underline">
                Contact PATI
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
