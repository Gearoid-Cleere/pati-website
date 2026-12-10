import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const details = [
  "Four Tuesday evenings",
  "Beginning 19 January 2027",
  "7:00pm Ireland time",
  "Eight structured modules",
  "Live online",
  "Recordings and relevant access until 30 June 2027",
  "Led by Dr Richard Hogan",
]

const buttonClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function ParentsProgramme() {
  return (
    <section aria-labelledby="parents-programme-heading" className="bg-background py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <article className="rounded-2xl border border-primary/20 bg-card p-5 shadow-sm sm:p-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-6">
            <div className="min-w-0">
              <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
                CURRENT PROGRAMME
              </p>
              <h2
                id="parents-programme-heading"
                className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
              >
                Parenting in the Age of AI
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Four live, expert-led evenings helping parents understand AI and prepare children
                for a changing world.
              </p>
            </div>
            <ul className="grid content-start gap-3 sm:grid-cols-2 lg:row-span-2">
              {details.map((detail) => (
                <li key={detail} className="flex min-w-0 items-start gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-foreground">{detail}</span>
                </li>
              ))}
            </ul>
            <div>
              <Button asChild className={buttonClass}>
                <Link href={AI_PROGRAMME_PATH}>Explore the programme</Link>
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
