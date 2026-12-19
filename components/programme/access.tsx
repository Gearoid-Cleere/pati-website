import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const benefits = [
  {
    title: "Autumn programme recordings",
    text: "Watch Parenting the Tech-Savvy Child on demand.",
  },
  {
    title: "Four live AI evenings",
    text: "Join the complete Parenting in the Age of AI series.",
  },
  {
    title: "Spring programme recordings",
    text: "Catch up or revisit the sessions as recordings become available.",
  },
  {
    title: "Access through 30 June 2027",
    text: "Continue using the relevant programme recordings after the live series.",
  },
]

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

export function ProgrammeAccess() {
  return (
    <section
      id="access"
      aria-labelledby="tech-savvy-access-heading"
      className="scroll-mt-24 bg-primary py-10 text-primary-foreground"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground sm:tracking-[0.18em]">
            PARTICIPANT ACCESS
          </p>
          <h2
            id="tech-savvy-access-heading"
            className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight sm:text-4xl"
          >
            One registration. Two programmes. Access through June 2027.
          </h2>
          <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-primary-foreground sm:text-lg">
            <p>
              Parenting the Tech-Savvy Child remains available as programme recordings through PATI’s
              current participant bundle.
            </p>
            <p>
              The bundle includes both programmes, with relevant recordings available until 30 June
              2027.
            </p>
          </div>
        </div>
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-8 lg:gap-4">
          {benefits.map((benefit) => (
            <li
              key={benefit.title}
              className="flex min-w-0 gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 sm:p-5"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15"
                aria-hidden="true"
              >
                <Check className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-medium tracking-tight">{benefit.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="secondary" className={actionClass}>
            <Link href={AI_PROGRAMME_PATH}>Explore Parenting in the Age of AI</Link>
          </Button>
          <Link
            href="/parents"
            className="inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-primary-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            See how parents can join
          </Link>
        </div>
      </div>
    </section>
  )
}
