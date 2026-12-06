import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const included = [
  "Parenting the Tech-Savvy Child",
  "Parenting in the Age of AI",
  "Organisation-specific employee invitation",
  "Ready-to-share internal communications",
  "PATI-managed registration and programme delivery",
  "Card payment or invoice request",
]

export function OrganisationsPartnership() {
  return (
    <>
      <section
        id="organisation-partnership"
        aria-labelledby="organisation-partnership-heading"
        className="scroll-mt-24 bg-secondary/20 py-8 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <article className="min-w-0 max-w-3xl rounded-2xl border border-primary/40 bg-primary/[0.035] p-7 sm:p-8">
            <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
              ANNUAL ORGANISATION PARTNERSHIP
            </p>
            <h2
              id="organisation-partnership-heading"
              className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground"
            >
              A complete parent-support programme for your organisation
            </h2>
            <p className="mt-4 font-serif text-5xl font-normal tracking-tight text-foreground">
              <span className="whitespace-nowrap">€999.95</span>
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              One organisation registration creates access across both PATI parent-education series
              during the 2026/27 programme year.
            </p>
            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-foreground">
              Your organisation pays once. Participating employees or parents register individually
              for <span className="whitespace-nowrap">€24.95</span>.
            </p>
            <div className="mt-8">
              <Button
                asChild
                className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"
              >
                <Link href="/register/organisation">
                  Register your organisation <span className="whitespace-nowrap">· €999.95</span>
                </Link>
              </Button>
              <p className="mt-4 text-[15px] text-muted-foreground">
                <Link
                  href="/register/organisation#request-invoice"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Request an invoice
                </Link>
              </p>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              PATI manages participant registration, payment, programme access, delivery and
              communications.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="organisation-payments-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2
            id="organisation-payments-heading"
            className="max-w-3xl font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            How organisation and participant access work
          </h2>
          <div className="mt-6 grid min-w-0 gap-4 lg:grid-cols-2">
            <article className="min-w-0 rounded-2xl border border-border bg-card p-6 sm:p-7">
              <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                Organisation partnership
              </h3>
              <p className="mt-3 font-serif text-3xl font-normal tracking-tight text-foreground">
                <span className="whitespace-nowrap">€999.95</span> once
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Establishes your organisation’s PATI relationship, provides access across both
                programme series and enables PATI to issue your private employee-registration
                invitation.
              </p>
            </article>
            <article className="min-w-0 rounded-2xl border border-border bg-card p-6 sm:p-7">
              <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                Individual participant access
              </h3>
              <p className="mt-3 font-serif text-3xl font-normal tracking-tight text-foreground">
                <span className="whitespace-nowrap">€24.95</span> per participating parent
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Provides that parent with the Autumn programme recordings, the live Parenting in the
                Age of AI series, its recordings and relevant access until 30 June 2027.
              </p>
            </article>
          </div>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-foreground">
            The organisation does not collect participant payments. Parents register and pay PATI
            directly through the organisation-specific invitation.
          </p>
        </div>
      </section>
    </>
  )
}
