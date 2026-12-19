import Link from "next/link"
import { Check } from "lucide-react"
import { MidYearSchoolAction } from "@/components/schools/mid-year-action"

const currentOffer = [
  "Parenting in the Age of AI",
  "January 2027 live programme",
  "Parents register for €14.95",
  "Eligible teachers and school staff receive free access",
  "Best route for a new school joining now",
]

const annualPartnership = [
  "Both 2026/27 PATI programmes",
  "Relevant programme recordings",
  "Wider academic-year partnership access through 30 June 2027",
  "Existing annual partners retain their full partnership benefits",
]

function ComparisonList({
  items,
  muted = false,
}: {
  items: string[]
  muted?: boolean
}) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className={`flex gap-3 text-[15px] leading-relaxed ${muted ? "text-muted-foreground" : "text-foreground"}`}
        >
          <Check
            className={`mt-0.5 h-4 w-4 shrink-0 ${muted ? "text-muted-foreground" : "text-accent"}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function SchoolsOptions({ midYearCheckoutReady }: { midYearCheckoutReady: boolean }) {
  return (
    <section id="school-options" aria-labelledby="school-options-heading" className="scroll-mt-24 bg-secondary/20 py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <h2 id="school-options-heading" className="sr-only">
          School partnership options
        </h2>
        <p className="max-w-3xl rounded-xl border border-primary/25 bg-card px-5 py-4 text-[15px] font-medium leading-relaxed text-foreground sm:px-6">
          Already a Full Academic Year Partner school? Your Spring series access is included—do not
          register or pay again.
        </p>

        <article className="mt-6 min-w-0 rounded-2xl border border-primary/40 bg-card p-6 shadow-sm sm:p-8 lg:p-10">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            CURRENT SCHOOL OFFER
          </p>
          <h3 className="mt-4 max-w-3xl text-balance font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Join Parenting in the Age of AI
          </h3>
          <p className="mt-4 font-serif text-5xl font-normal tracking-tight text-foreground">€199.95</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground">
            Give your school community access to the January 2027 Parenting in the Age of AI
            programme. Parents register individually for €14.95, and eligible teachers and school
            staff receive free access.
          </p>
          <div className="mt-8">
            <MidYearSchoolAction ready={midYearCheckoutReady} tone="card" />
          </div>
        </article>

        <aside className="mt-4 min-w-0 rounded-2xl border border-border bg-background px-6 py-6 sm:px-8 sm:py-7">
          <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground sm:tracking-[0.18em]">
            FULL ACADEMIC-YEAR PARTNERSHIP
          </p>
          <h3 className="mt-3 text-balance font-serif text-2xl font-normal tracking-tight text-foreground">
            2026/27 Annual School Partnership
          </h3>
          <p className="mt-3 font-serif text-3xl font-normal tracking-tight text-foreground">€499.95</p>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            The full-year partnership covers both PATI parent programmes across the 2026/27 academic
            year, together with the relevant recordings and wider partnership access through 30 June
            2027.
          </p>
          <Link
            href="/register/school"
            className="mt-4 inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Annual partnership registration
          </Link>
        </aside>

        <div className="mt-5 grid min-w-0 gap-4 lg:grid-cols-2">
          <article className="min-w-0 rounded-2xl border border-primary/25 bg-card p-6">
            <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
              €199.95 current programme access
            </h3>
            <ComparisonList items={currentOffer} />
          </article>
          <article className="min-w-0 rounded-2xl border border-border bg-background p-6">
            <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
              €499.95 annual partnership
            </h3>
            <ComparisonList items={annualPartnership} muted />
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
            The school purchases the partnership. Each parent registers separately with PATI for
            €14.95, and the school does not collect that payment. A Mid-Year School Partnership
            covers the live Spring series. A Full Academic Year Partnership covers both 2026/27
            programmes. Entitled access continues until 30 June 2027. Schools can pay by card or
            request an invoice.
          </p>
        </div>
      </div>
    </section>
  )
}
