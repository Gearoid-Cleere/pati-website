import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_ACCESS_PATH } from "@/lib/programmes"

export function ProgrammeFinalCta() {
  return (
    <section className="border-t border-border/40 bg-muted/30 py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-12">
        <h2 className="font-serif text-[1.9rem] font-normal tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          Ready to Join the PATI Programme?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Independent parent registration is €79.95. It includes the Autumn Parenting the Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, its recordings, and access until 30 June 2027.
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

          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-auto min-h-14 min-w-0 max-w-full whitespace-normal px-5 py-3 text-center text-[15px] font-medium leading-snug sm:px-8"
          >
            <Link href="#access">Choose How to Access</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
