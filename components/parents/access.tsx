import Link from "next/link"
import { Button } from "@/components/ui/button"
import { RouteAdvocacy } from "@/components/route-advocacy"

const buttonClass =
  "h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-center text-[15px] leading-snug"

export function ParentsAccess() {
  return (
    <section
      id="access"
      aria-labelledby="parents-access-heading"
      className="scroll-mt-24 bg-background py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            CHOOSE YOUR ROUTE
          </p>
          <h2
            id="parents-access-heading"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            How would you like to join?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            The programme is the same. Your registration route depends on whether you are joining
            through a participating school, through your workplace, or independently.
          </p>
        </div>

        <div className="mt-6 max-w-3xl rounded-2xl bg-secondary px-5 py-4 sm:px-6">
          <h3 className="font-serif text-lg font-medium tracking-tight text-foreground">
            A shared approach works better
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            PATI takes a systems-based approach. Working through schools and workplaces helps
            create a shared understanding and a more consistent way of supporting families around
            technology. If neither is participating, parents can still register directly with PATI.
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
  )
}
