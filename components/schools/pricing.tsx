import Link from "next/link"
import { Button } from "@/components/ui/button"

const included = [
  "Annual school registration and ongoing PATI partnership",
  "Ready-to-share parent communications and registration information",
  "Access to the PATI parent programme for your school community",
  "Live online programme delivery",
  "Programme recordings included with your registration remain available until 30 June 2027",
  "Direct PATI communication with registered parents",
  "Ongoing collaboration with your school around parent participation",
]

export function SchoolsPricing() {
  return (
    <section className="bg-secondary/20 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Bring PATI to Your School
          </h2>
        </div>

        <div className="mx-auto max-w-xl rounded-2xl border border-border/60 bg-card p-8 shadow-sm lg:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
            Annual School Partnership
          </p>

          <p className="mt-5 font-serif text-5xl font-normal tracking-tight text-foreground">
            €499.95
          </p>

          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
            The Annual School Partnership covers both Parenting the Tech-Savvy Child and
            Parenting in the Age of AI. It already includes the January programme, so the school
            should not also purchase January School Programme Access.
          </p>

          <div className="mt-8 border-t border-border/60 pt-6">
            <p className="font-medium text-foreground">Parents at an Annual Partner school: €14.95 once</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              That one registration covers both programme series during the relevant school year.
              A parent who joins in January receives the Autumn recordings, the live January
              programme, and its recordings. Eligible teachers and staff receive both programmes
              and the relevant recordings. Programme recordings included with your registration remain available until 30 June 2027.
            </p>
          </div>

          <p className="mt-8 text-sm font-medium text-foreground">Included</p>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted-foreground">
            {included.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Button size="lg" asChild className="mt-10 h-auto min-h-14 w-full min-w-0 whitespace-normal px-5 py-3 text-center text-[15px] font-medium leading-snug sm:px-8">
            <Link href="/register/school">
              Annual School Partnership <span className="whitespace-nowrap">· €499.95</span>
            </Link>
          </Button>

          <p className="mt-4 text-center text-sm text-muted-foreground">Secure payment through Stripe.</p>
        </div>
      </div>
    </section>
  )
}
