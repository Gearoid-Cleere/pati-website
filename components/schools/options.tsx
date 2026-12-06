import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MidYearSchoolAction } from "@/components/schools/mid-year-action"

const springIncludes = [
  "Four live parent-education evenings",
  "Ready-to-share school communications",
  "Spring family resources",
  "Eligible staff access at no additional cost",
  "Relevant recordings available until 30 June 2027",
]

const fullYearIncludes = [
  "Autumn and Spring live parent series",
  "Full-year communications and family resources",
  "Staff access across both programmes",
  "Parents’ Association and Board materials",
  "Feedback and end-of-year review",
]

function InclusionList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function SchoolsOptions({ midYearCheckoutReady }: { midYearCheckoutReady: boolean }) {
  return (
    <section id="school-options" aria-labelledby="school-options-heading" className="bg-secondary/20 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            SCHOOL PARTNERSHIP OPTIONS
          </p>
          <h2
            id="school-options-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            A simple way to support parents this Spring
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Schools can join PATI for the Spring Parenting in the Age of AI series. Existing Full
            Academic Year Partner schools already have Spring access included.
          </p>
        </div>

        <p className="mt-8 max-w-3xl rounded-xl border border-primary/25 bg-card px-5 py-4 text-[15px] font-medium leading-relaxed text-foreground sm:px-6">
          Already a Full Academic Year Partner school? Your Spring series access is included—do not
          register or pay again.
        </p>

        <div className="mt-6 grid min-w-0 items-stretch gap-5 lg:grid-cols-2">
          <article className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/40 bg-primary/[0.035] p-7 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
                JOIN FOR SPRING
              </p>
              <span className="inline-flex rounded-full border border-primary/25 bg-background px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-primary">
                CURRENT SPRING OFFER
              </span>
            </div>
            <h3 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground">
              Mid-Year School Partnership
            </h3>
            <p className="mt-4 font-serif text-5xl font-normal tracking-tight text-foreground">€199.95</p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Bring the live Parenting in the Age of AI series to your school community during
              Spring 2027.
            </p>
            <InclusionList items={springIncludes} />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground">
              Parents register individually for €14.95 and receive the Autumn recordings together
              with the live Spring series and its recordings.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-foreground">
              <span className="font-medium">Best for: </span>
              Schools looking for an immediate, low-administration way to support parents this
              Spring.
            </p>
            <div className="mt-auto pt-8">
              <MidYearSchoolAction ready={midYearCheckoutReady} tone="card" />
            </div>
          </article>

          <article className="flex h-full min-w-0 flex-col rounded-2xl border border-border bg-card p-7 sm:p-8">
            <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
              JOIN FROM AUTUMN
            </p>
            <h3 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground">
              Full Academic Year Partnership
            </h3>
            <p className="mt-4 font-serif text-5xl font-normal tracking-tight text-foreground">€499.95</p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              The complete PATI partnership for Academic Year 2026/27.
            </p>
            <InclusionList items={fullYearIncludes} />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground">
              <span className="font-medium">Best for: </span>
              Schools participating across the complete 2026/27 academic year.
            </p>
            <div className="mt-auto pt-8">
              <Button asChild variant="outline" className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug">
                <Link href="/register/school">
                  Start the Full Academic Year Partnership{" "}
                  <span className="whitespace-nowrap">· €499.95</span>
                </Link>
              </Button>
            </div>
          </article>
        </div>

        <div className="mt-5 rounded-2xl border border-border bg-background px-6 py-7 sm:px-8">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
            PATI handles the delivery
          </h3>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            PATI provides the programme, parent registration, live access, recordings and
            ready-to-share communications. Your school provides the trusted connection to its
            parent community.
          </p>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-foreground">
            The school partnership equips the school and its staff. The €14.95 parent registration
            provides each parent with individual programme and recording access.
          </p>
        </div>
      </div>
    </section>
  )
}
