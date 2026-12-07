import Link from "next/link"
import { Button } from "@/components/ui/button"

const buttonClass =
  "h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-center text-[15px] leading-snug"

export function ParentsAccess() {
  return (
    <section
      id="parent-access"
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
            independently, through a participating school or through your workplace.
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
              JOIN THROUGH MY SCHOOL
            </p>
            <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
              Participating-school parent
            </h3>
            <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground">
              <span className="whitespace-nowrap">€14.95</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              For parents whose school is participating in the 2026/27 PATI programme.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              If you already registered and paid €14.95 through an Annual Partner school for the
              Autumn programme, you do not need to register or pay again for Spring access.
            </p>
            <p className="mt-3 text-[15px]">
              <Link href="/schools" className="font-medium text-foreground underline-offset-4 hover:underline">
                My school is not yet participating
              </Link>
            </p>
            <div className="mt-6 lg:mt-auto lg:pt-6">
              <Button asChild className={buttonClass}>
                <Link href="/register/ai/school-parent">
                  Register through my school <span className="whitespace-nowrap">· €14.95</span>
                </Link>
              </Button>
            </div>
          </article>

          <article className="flex min-w-0 flex-col rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <p className="text-sm font-medium tracking-[0.16em] text-accent">
              JOIN THROUGH MY WORKPLACE
            </p>
            <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-foreground">
              Workplace participant
            </h3>
            <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground">
              <span className="whitespace-nowrap">€24.95</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              For parents whose employer or organisation has provided a private PATI invitation.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground">
              Use the organisation-specific invitation supplied by your workplace to register and
              pay. There is no public workplace checkout.
            </p>
            <div className="mt-6 lg:mt-auto lg:pt-6">
              <Button asChild className={buttonClass}>
                <Link href="/register/ai/organisation-user">How workplace access works</Link>
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
