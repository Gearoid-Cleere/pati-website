import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

export function ParentsFinalCta() {
  return (
    <section aria-labelledby="parents-close" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="max-w-xl">
          <h2 id="parents-close" className="font-serif text-[2rem] font-normal tracking-tight sm:text-4xl">
            Ready to join Parenting in the Age of AI?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            Choose the registration route that applies to you.
          </p>
          <div className="mt-6">
            <Button
              asChild
              variant="secondary"
              className="h-auto min-h-12 w-full whitespace-normal bg-primary-foreground px-5 py-3 text-center text-[15px] leading-snug text-primary hover:bg-primary-foreground/90 sm:w-auto"
            >
              <Link href="#parent-access">Choose how to join</Link>
            </Button>
            <p className="mt-4 text-[15px]">
              <Link
                href={AI_PROGRAMME_PATH}
                className="font-medium text-primary-foreground underline-offset-4 hover:underline"
              >
                Explore the programme
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
