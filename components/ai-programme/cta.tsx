import Link from "next/link"
import { Building2, Check, School } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RouteAdvocacy } from "@/components/route-advocacy"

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

const buttonClass =
  "h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-center text-[15px] leading-snug"

export function AiProgrammeCta() {
  return (
    <>
      <section
        aria-labelledby="ai-entitlement-heading"
        className="bg-primary py-16 text-primary-foreground lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground sm:tracking-[0.18em]">
              PARTICIPANT ACCESS
            </p>
            <h2
              id="ai-entitlement-heading"
              className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight sm:text-4xl"
            >
              One registration. Two programmes. Access through June 2027.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground sm:text-lg">
              Your registration includes both programmes, with the relevant recordings available
              until 30 June 2027.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10">
            {benefits.map((benefit) => (
              <li
                key={benefit.title}
                className="flex min-w-0 gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-5 sm:p-6"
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

            <article className="flex min-w-0 flex-col rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
              <p className="text-sm font-medium tracking-[0.16em] text-accent">JOIN INDEPENDENTLY</p>
              <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
                Independent parent
              </h3>
              <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground">
                <span className="whitespace-nowrap">€79.95</span>
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                For parents registering directly with PATI, including where their school or workplace
                is not yet participating.
              </p>
              <div className="mt-6 lg:mt-auto lg:pt-6">
                <Button asChild className={buttonClass}>
                  <Link href="/register/ai/parent">
                    Register independently <span className="whitespace-nowrap">· €79.95</span>
                  </Link>
                </Button>
              </div>
            </article>
          </div>

          <RouteAdvocacy />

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

      <section aria-labelledby="ai-institutions-heading" className="bg-secondary py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
              FOR SCHOOLS AND ORGANISATIONS
            </p>
            <h2
              id="ai-institutions-heading"
              className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
            >
              Bring PATI to your community
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Give parents access to expert-led support through a PATI school or organisation
              partnership.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <article className="flex min-w-0 flex-col rounded-2xl border border-primary/20 bg-card p-5 shadow-sm sm:p-6">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <School className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-medium tracking-tight text-foreground">
                School partnerships
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Explore current partnership options, parent access and resources for your school.
              </p>
              <div className="mt-6 sm:mt-auto sm:pt-6">
                <Button asChild className={buttonClass}>
                  <Link href="/schools">Explore school partnerships</Link>
                </Button>
              </div>
            </article>
            <article className="flex min-w-0 flex-col rounded-2xl border border-primary/20 bg-card p-5 shadow-sm sm:p-6">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-medium tracking-tight text-foreground">
                Organisation partnerships
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Support parents and employees through the Annual Organisation Partnership and private
                participant access.
              </p>
              <div className="mt-6 sm:mt-auto sm:pt-6">
                <Button asChild className={buttonClass}>
                  <Link href="/organisations">Explore organisation partnerships</Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
