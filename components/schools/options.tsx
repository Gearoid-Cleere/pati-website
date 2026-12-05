import Link from "next/link"
import { Button } from "@/components/ui/button"

const annualIncludes = [
  "Begins at the start of the academic year",
  "Full-year PATI–school relationship",
  "Both live programme series",
  "Full-year communications calendar",
  "Two programme-promotion cycles",
  "Full family resource library",
  "Eligible staff access across both programmes",
  "Parents’ Association and Board materials",
  "Autumn, January and end-of-year feedback",
  "Relevant recordings until 30 June 2027",
  "Parents register once for €14.95 across both programme series",
]

const januaryIncludes = [
  "For schools that do not already hold the Annual School Partnership",
  "Live Parenting in the Age of AI programme",
  "January communications and registration pack",
  "January-relevant family resources",
  "Parents’ Association and Board AI briefing",
  "January feedback and programme-development input",
  "Eligible staff receive the January programme and its recordings",
  "Individually registered paying parents also receive the Autumn Parenting the Tech-Savvy Child recordings",
  "Recordings remain available until 30 June 2027",
  "Parent registration is €14.95",
]

export function SchoolsOptions() {
  return (
    <section id="school-options" aria-labelledby="school-options-heading" className="bg-secondary/20 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="school-options-heading"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Two opportunities to join during the school year
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Choose the partnership that matches where your school is in the year. Parent
            registration stays separate, and parents pay PATI directly.
          </p>
        </div>

        <p className="mt-8 rounded-xl border border-primary/25 bg-card px-5 py-4 text-[15px] font-medium leading-relaxed text-foreground sm:px-6">
          A school holding the Annual School Partnership is already entitled to the January
          programme and must not purchase January School Programme Access separately.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="flex min-w-0 flex-col rounded-2xl border border-primary/30 bg-card p-7 sm:p-8">
            <p className="text-sm font-medium tracking-[0.18em] text-accent">ANNUAL SCHOOL PARTNERSHIP</p>
            <p className="mt-4 font-serif text-5xl font-normal tracking-tight text-foreground">€499.95</p>
            <ul className="mt-6 space-y-2.5">
              {annualIncludes.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8 h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug">
              <Link href="/register/school">
                Start the Annual School Partnership <span className="whitespace-nowrap">· €499.95</span>
              </Link>
            </Button>
          </article>

          <article className="flex min-w-0 flex-col rounded-2xl border border-border/60 bg-card p-7 sm:p-8">
            <p className="text-sm font-medium tracking-[0.18em] text-accent">JANUARY SCHOOL PROGRAMME ACCESS</p>
            <p className="mt-4 font-serif text-5xl font-normal tracking-tight text-foreground">€199.95</p>
            <ul className="mt-6 space-y-2.5">
              {januaryIncludes.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              January School Programme Access does not include retrospective live Autumn
              participation for the school.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-8 h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug"
            >
              <Link href="/register/ai/school">
                Start January School Programme Access <span className="whitespace-nowrap">· €199.95</span>
              </Link>
            </Button>
          </article>
        </div>
      </div>
    </section>
  )
}
