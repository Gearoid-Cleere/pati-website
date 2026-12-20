"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { InvitationPanel, useInvitationShare } from "@/components/route-advocacy"

const cardActionClass =
  "h-auto min-h-12 w-full min-w-0 max-w-full whitespace-normal break-words text-center text-[15px] leading-snug"

const inviteActionClass =
  "inline-flex min-h-11 w-full min-w-0 items-center justify-center rounded-md bg-transparent px-2 text-center text-[15px] font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

export function PathwayCards() {
  const share = useInvitationShare()

  return (
    <section
      id="access"
      aria-labelledby="how-to-join-heading"
      className="scroll-mt-24 bg-secondary/20 py-8 lg:py-12"
    >
      <div className="mx-auto min-w-0 max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            HOW TO JOIN
          </p>
          <h2
            id="how-to-join-heading"
            className="mt-3 text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Choose the route that applies to you
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-4">
            The current participant bundle includes Parenting the Tech-Savvy Child recordings, the
            four Parenting in the Age of AI evenings and relevant recordings through 30 June 2027.
          </p>
        </div>

        <div className="mt-6 grid min-w-0 grid-cols-1 items-stretch gap-3 lg:mt-8 lg:grid-cols-3 lg:gap-6">
          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/70 bg-card p-5">
            <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
              School parent
            </h3>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-foreground">
              <span className="whitespace-nowrap">€14.95</span>
            </p>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              For parents registering through a participating school.
            </p>
            <Button asChild className={`mt-5 ${cardActionClass}`}>
              <Link href="/register/ai/school-parent">Register through my school</Link>
            </Button>
            <div className="mt-1 flex min-h-11 min-w-0 items-center">
              <button
                ref={share.schoolButtonRef}
                type="button"
                className={inviteActionClass}
                aria-expanded={share.openPanel === "school"}
                aria-controls={share.panelId}
                onClick={() => share.togglePanel("school")}
              >
                Ask my school to join
              </button>
            </div>
          </article>

          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/70 bg-card p-5">
            <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
              Workplace parent
            </h3>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-foreground">
              <span className="whitespace-nowrap">€24.95</span>
            </p>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              For parents registering through a participating workplace or organisation.
            </p>
            <Button asChild className={`mt-5 ${cardActionClass}`}>
              <Link href="/register/ai/organisation-user">Register through my work</Link>
            </Button>
            <div className="mt-1 flex min-h-11 min-w-0 items-center">
              <button
                ref={share.workplaceButtonRef}
                type="button"
                className={inviteActionClass}
                aria-expanded={share.openPanel === "workplace"}
                aria-controls={share.panelId}
                onClick={() => share.togglePanel("workplace")}
              >
                Ask my work to join
              </button>
            </div>
          </article>

          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/70 bg-card p-5">
            <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
              Independent parent
            </h3>
            <p className="mt-2 font-serif text-4xl font-normal tracking-tight text-foreground">
              <span className="whitespace-nowrap">€79.95</span>
            </p>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              For parents registering directly with PATI, including where their school or workplace
              is not yet participating.
            </p>
            <Button asChild className={`mt-5 ${cardActionClass}`}>
              <Link href="/register/ai/parent">Register independently</Link>
            </Button>
            <div className="mt-1 hidden min-h-11 lg:block" aria-hidden="true" />
          </article>
        </div>

        {share.panel ? (
          <div className="mx-auto mt-6 w-full min-w-0 max-w-3xl">
            <InvitationPanel
              panelId={share.panelId}
              openPanel={share.openPanel}
              panel={share.panel}
              onClose={share.closePanel}
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}
