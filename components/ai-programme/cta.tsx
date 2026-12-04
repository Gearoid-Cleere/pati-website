import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TECH_SAVVY_PROGRAMME_PATH } from "@/lib/programmes"

const registrationOptions = [
  {
    title: "Independent parent",
    price: "€79.95",
    description:
      "Independent parent registration is €79.95. It includes the Autumn Parenting the Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, its recordings, and access until 30 June 2027.",
    href: "/register/ai/parent",
    cta: "Register independently · €79.95",
  },
  {
    title: "Participating-school parent",
    price: "€14.95",
    description:
      "Parents at a participating school register once for €14.95. At an Annual Partner school, that registration covers both programme series. A January joiner receives the Autumn recordings, the live January programme, and its recordings, available until 30 June 2027. If you already registered and paid €14.95 through an Annual Partner school during the Autumn programme, you do not need to register or pay again for January.",
    href: "/register/ai/school-parent",
    cta: "Register through your school · €14.95",
  },
  {
    title: "Annual School Partnership",
    price: "€499.95",
    description:
      "The Annual School Partnership covers both live programme series. Parents register once for €14.95. Eligible teachers and staff receive both programmes and the relevant recordings. A school holding this partnership is already entitled to the January programme and must not purchase January School Programme Access separately.",
    href: "/register/school",
    cta: "Start the Annual School Partnership · €499.95",
  },
  {
    title: "January School Programme Access",
    price: "€199.95",
    description:
      "January School Programme Access provides the school with the live January Parenting in the Age of AI programme. It does not provide retrospective live Autumn participation. Individually registered paying parents also receive the Autumn recordings. Eligible staff receive the January programme and its recordings only. Programme recordings included with your registration remain available until 30 June 2027. Schools that already hold the Annual School Partnership should not choose this option.",
    href: "/register/ai/school",
    cta: "Start January School Programme Access · €199.95",
  },
] as const

export function AiProgrammeCta() {
  return (
    <section id="access" className="scroll-mt-24 border-t border-border/40 bg-muted/30 py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-[1.9rem] font-normal tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Registration is now open
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Parenting in the Age of AI begins Tuesday, 19 January 2027 and will be delivered live online over four Tuesday evenings at 7:00pm Ireland time.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:mt-14">
          {registrationOptions.map((option) => (
            <article
              key={option.title}
              className="flex flex-col rounded-2xl border border-border/60 bg-card p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {option.title}
              </h3>
              <p className="mt-3 text-lg font-semibold text-foreground">{option.price}</p>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                {option.description}
              </p>
              <div className="mt-8">
                <Button asChild className="h-11 w-full text-[15px]">
                  <Link href={option.href}>{option.cta}</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl text-center">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
            Already participating through a school or organisation?
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Parents at a participating school register once for €14.95.{" "}
            <Link
              href="/register/ai/organisation-user"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              January organisation participant registration
            </Link>{" "}
            is €24.95 and includes the Autumn recordings, the live January programme, and its recordings until 30 June 2027. Eligible teachers and staff at an Annual Partner school receive both programmes. Eligible staff at a January-only school receive the January programme and its recordings only.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border/60 bg-background px-6 py-8 text-center sm:px-10">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
            Already holding the Annual School Partnership
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            A school holding the €499.95 Annual School Partnership is already entitled to the January programme and must not purchase the €199.95 January School Programme Access separately. Parents who already registered and paid €14.95 through that school during the Autumn programme do not need to register or pay again for January. PATI will provide January programme access separately.
          </p>
          <div className="mt-8">
            <Button asChild variant="outline" className="h-11 px-8 text-[15px]">
              <Link href="/contact">Contact PATI</Link>
            </Button>
          </div>
        </div>

        <p className="mt-10 text-center">
          <Link
            href={TECH_SAVVY_PROGRAMME_PATH}
            className="text-[15px] font-medium text-foreground underline-offset-4 hover:underline"
          >
            View Parenting the Tech-Savvy Child
          </Link>
        </p>
      </div>
    </section>
  )
}
