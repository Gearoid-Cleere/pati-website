import Link from "next/link"
import { Button } from "@/components/ui/button"

const payments = [
  {
    title: "Organisation partnership",
    price: "€999.95",
    caption: "2026/27 annual partnership",
    text: "Establishes your organisation’s PATI partnership, provides access across both programme series, and enables PATI to prepare your private employee-registration route.",
  },
  {
    title: "Participating employee parent",
    price: "€24.95",
    caption: "Paid by the employee parent",
    text: "Each participating employee parent registers and pays individually through the private organisation link, receiving both programmes and the relevant access through 30 June 2027.",
  },
]

export function OrganisationsPartnership() {
  return (
    <section
      id="organisation-partnership"
      aria-labelledby="organisation-partnership-heading"
      className="scroll-mt-24 bg-secondary/20 py-8 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          HOW ACCESS WORKS
        </p>
        <h2
          id="organisation-partnership-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          One organisation partnership. Individual parent access.
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Your organisation establishes the partnership. Employees then choose whether to
          participate through your private registration route.
        </p>
        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-2">
          {payments.map((payment) => (
            <article
              key={payment.title}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/20 bg-card p-6 shadow-sm sm:p-7"
            >
              <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                {payment.title}
              </h3>
              <p className="mt-3 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
                {payment.price}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{payment.caption}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground">{payment.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-foreground">
          Employee participation is optional. The organisation does not pay each €24.95
          registration. PATI manages individual registration, joining information, programme access
          and recordings. Your organisation introduces the partnership and shares the private link
          internally.
        </p>
        <div className="mt-8">
          <Button
            asChild
            className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"
          >
            <Link href="/register/organisation">Register your organisation · €999.95</Link>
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
      </div>
    </section>
  )
}
