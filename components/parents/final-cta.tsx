import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_ACCESS_PATH } from "@/lib/programmes"

export function ParentsFinalCta() {
  return (
    <section className="border-t border-border/40 bg-muted/30 py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-12">
        <h2 className="font-serif text-[1.9rem] font-normal tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          Ready to Join PATI?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Independent parent registration is €79.95. It includes the Autumn Parenting the
          Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, its
          recordings, and access until 30 June 2027. Parents at an Annual Partner school register
          once for €14.95.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4">
          <Button
            size="lg"
            asChild
            className="h-auto min-h-14 min-w-0 max-w-full whitespace-normal px-5 py-3 text-center text-[15px] font-medium leading-snug sm:px-8"
          >
            <Link href={AI_PROGRAMME_ACCESS_PATH}>
              View parent access options
            </Link>
          </Button>

          <div>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-auto min-h-14 min-w-0 max-w-full whitespace-normal border-primary/40 bg-primary/10 px-5 py-3 text-center text-[15px] font-medium leading-snug text-foreground shadow-none hover:bg-primary/15 hover:text-foreground sm:px-8"
            >
              <Link href="/register/school-parent">
                Access Through Your School <span className="whitespace-nowrap">· €14.95</span>
              </Link>
            </Button>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              €14.95 once at an Annual Partner school, for both programme series. January options are on the Parenting in the Age of AI page.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
