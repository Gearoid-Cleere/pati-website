import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_ACCESS_PATH } from "@/lib/programmes"

export function ProgrammeAccess() {
  return (
    <section id="access" className="scroll-mt-24 bg-background pt-16 pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Choose How to Access
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Parents can join independently. Schools and organisations register first; their
            communities then access the programme at the associated rate.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-border/60 bg-card p-8 shadow-sm lg:p-9">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Independent Parent
            </p>
            <p className="mt-5 font-serif text-4xl font-normal tracking-tight text-foreground lg:text-5xl">
              €79.95
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              Independent parent registration is €79.95. It includes the Autumn Parenting the
              Tech-Savvy Child recordings, the live Parenting in the Age of AI programme, its
              recordings, and access until 30 June 2027.
            </p>
            <Button
              size="lg"
              asChild
              className="mt-8 h-auto min-h-14 w-full min-w-0 whitespace-normal px-4 py-3 text-center text-[15px] font-medium leading-snug"
            >
              <Link href={AI_PROGRAMME_ACCESS_PATH}>
                <span className="min-w-0">View parent access options</span>
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-border/40 bg-secondary/20 p-8 lg:p-9">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Registered School
            </p>
            <p className="mt-5 font-serif text-4xl font-normal tracking-tight text-foreground lg:text-5xl">
              €499.95
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Annual School Partnership</p>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              Covers both live programme series. Parents register once for €14.95. Eligible
              teachers and staff receive both programmes and the relevant recordings. This already
              includes the January programme.
            </p>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="mt-8 h-auto min-h-14 w-full min-w-0 whitespace-normal px-4 py-3 text-center text-[15px] font-medium leading-snug"
            >
              <Link href="/register/school">
                <span className="min-w-0">
                  Annual School Partnership <span className="whitespace-nowrap">· €499.95</span>
                </span>
              </Link>
            </Button>
            <div className="mt-8 rounded-xl border border-primary/50 bg-primary/10 p-5">
              <p className="text-sm font-medium text-foreground">Already at a registered school?</p>
              <p className="mt-3 font-serif text-3xl font-normal tracking-tight text-foreground">
                €14.95
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                One registration for parents at an Annual Partner school. It covers both programme
                series during the relevant school year.
              </p>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="mt-5 h-auto min-h-14 w-full min-w-0 whitespace-normal border-primary/50 bg-primary/15 px-4 py-3 text-center text-[15px] font-medium leading-snug text-foreground shadow-none hover:bg-primary/20 hover:text-foreground"
              >
                <Link href="/register/school-parent">
                  <span className="min-w-0">
                    Access Through Your School <span className="whitespace-nowrap">· €14.95</span>
                  </span>
                </Link>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border/40 bg-secondary/20 p-8 lg:p-9">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Organisation
            </p>
            <p className="mt-5 font-serif text-4xl font-normal tracking-tight text-foreground lg:text-5xl">
              €999.95
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Organisation Registration</p>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              This organisation registration is unchanged. A participating employee uses the
              organisation&apos;s private PATI link, registers for €24.95, and receives the Autumn
              recordings, the live January programme, and its recordings until 30 June 2027.
            </p>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="mt-8 h-auto min-h-14 w-full min-w-0 whitespace-normal px-4 py-3 text-center text-[15px] font-medium leading-snug"
            >
              <Link href="/register/organisation">
                <span className="min-w-0">
                  Register Your Organisation <span className="whitespace-nowrap">· €999.95</span>
                </span>
              </Link>
            </Button>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              <Link
                href="/programme/parenting-in-the-age-of-ai#access"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                View January access options
              </Link>
              . Workplace participants join through the organisation&apos;s private PATI link. The
              €999.95 annual organisation registration is unchanged.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
