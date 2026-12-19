import Link from "next/link"
import { Button } from "@/components/ui/button"

export function OrganisationsPartnership() {
  return (
    <section
      id="organisation-partnership"
      aria-labelledby="organisation-partnership-heading"
      className="scroll-mt-24 bg-secondary/20 py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          ORGANISATION PARTNERSHIP
        </p>
        <h2
          id="organisation-partnership-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          One organisation partnership. Individual parent access.
        </h2>
        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-2">
          <article className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/40 bg-card p-5 shadow-sm sm:p-6">
            <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Organisation partnership
            </h3>
            <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              €999.95
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              2026/27 annual partnership
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground">
              This establishes your organisation’s PATI partnership, provides access across both
              programme series, and enables PATI to prepare the private employee-registration route.
              Relevant participant access continues through 30 June 2027.
            </p>
          </article>
          <article className="flex h-full min-w-0 flex-col rounded-2xl border border-border bg-background p-5 sm:p-6">
            <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Participating employee parent
            </h3>
            <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              €24.95
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Paid by the employee parent
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground">
              Participation is optional. Employees who choose to join register and pay PATI directly
              through the organisation-specific private route. The organisation does not collect the
              participant payment. The participant receives both programmes and relevant access
              through 30 June 2027.
            </p>
          </article>
        </div>
        <div className="mt-6">
          <Button
            asChild
            className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"
          >
            <Link href="/register/organisation">Register your organisation · €999.95</Link>
          </Button>
          <p className="mt-4">
            <Link
              href="/register/organisation#request-invoice"
              className="inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Request an invoice
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
