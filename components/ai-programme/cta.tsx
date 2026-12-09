import Link from "next/link"
import { Button } from "@/components/ui/button"

const included = [
  "Autumn Parenting the Tech-Savvy Child recordings",
  "Four live Parenting in the Age of AI evenings",
  "Spring programme recordings",
  "Relevant programme access until 30 June 2027",
]

const buttonClass =
  "h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-center text-[15px] leading-snug"

export function AiProgrammeCta() {
  return (
    <>
      <section aria-labelledby="ai-entitlement-heading" className="bg-secondary/20 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
              PARTICIPANT ACCESS
            </p>
            <h2
              id="ai-entitlement-heading"
              className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
            >
              What your registration includes
            </h2>
            <ul className="mt-6 space-y-2">
              {included.map((item) => (
                <li key={item} className="text-[15px] leading-relaxed text-foreground">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
              The registration route and price depend on whether you join independently, through a
              participating school or through a workplace invitation.
            </p>
          </div>
        </div>
      </section>

      <section
        id="access"
        aria-labelledby="ai-access-heading"
        className="scroll-mt-24 bg-background py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
              CHOOSE YOUR ROUTE
            </p>
            <h2
              id="ai-access-heading"
              className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
            >
              How would you like to join?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Choose the registration route that applies to you. The Parenting in the Age of AI
              programme is the same across all three routes.
            </p>
          </div>

          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
            <article className="flex min-w-0 flex-col rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <p className="text-sm font-medium tracking-[0.16em] text-accent">JOIN INDEPENDENTLY</p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
                Independent parent
              </h3>
              <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground">
                <span className="whitespace-nowrap">€79.95</span>
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                For parents registering directly with PATI.
              </p>
              <div className="mt-6 lg:mt-auto lg:pt-6">
                <Button asChild className={buttonClass}>
                  <Link href="/register/ai/parent">
                    Register independently <span className="whitespace-nowrap">· €79.95</span>
                  </Link>
                </Button>
              </div>
            </article>

            <article className="flex min-w-0 flex-col rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <p className="text-sm font-medium tracking-[0.16em] text-accent">
                JOIN THROUGH YOUR SCHOOL
              </p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
                School parent
              </h3>
              <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground">
                <span className="whitespace-nowrap">€14.95</span>
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                For parents registering through a participating school.
              </p>
              <div className="mt-6 lg:mt-auto lg:pt-6">
                <Button asChild className={buttonClass}>
                  <Link href="/register/ai/school-parent">
                    Register through your school <span className="whitespace-nowrap">· €14.95</span>
                  </Link>
                </Button>
              </div>
            </article>

            <article className="flex min-w-0 flex-col rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <p className="text-sm font-medium tracking-[0.16em] text-accent">
                JOIN THROUGH YOUR WORKPLACE
              </p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
                Workplace parent
              </h3>
              <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground">
                <span className="whitespace-nowrap">€24.95</span>
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                For parents registering through a participating workplace or organisation.
              </p>
              <div className="mt-6 lg:mt-auto lg:pt-6">
                <Button asChild className={buttonClass}>
                  <Link href="/register/ai/organisation-user">
                    Register through your workplace{" "}
                    <span className="whitespace-nowrap">· €24.95</span>
                  </Link>
                </Button>
              </div>
            </article>
          </div>

          <div className="mt-8 max-w-3xl border-t border-border/70 pt-6">
            <p className="text-[15px] font-medium text-foreground">
              Already registered through your school?
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              If you paid €14.95 through an Annual Partner school for the Autumn programme, you do
              not need to register or pay again.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ai-institutions-heading" className="bg-secondary/20 py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2
            id="ai-institutions-heading"
            className="max-w-3xl font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Offering PATI through your school or organisation?
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="min-w-0">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                Schools can review the current partnership options, resources and registration
                process on the Schools page.
              </p>
              <p className="mt-3 text-[15px]">
                <Link href="/schools" className="font-medium text-foreground underline-offset-4 hover:underline">
                  For Schools
                </Link>
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                Employers and organisations can review the Annual Organisation Partnership and
                private employee-invitation process.
              </p>
              <p className="mt-3 text-[15px]">
                <Link
                  href="/organisations"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  For Organisations
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
