"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { InvitationPanel, useInvitationShare } from "@/components/route-advocacy"

const cardActionClass =
  "h-auto min-h-11 w-full min-w-0 max-w-full whitespace-normal break-words text-center text-[15px] leading-snug"

const inviteActionClass =
  "inline-flex h-11 w-full min-w-0 items-center justify-center rounded-md bg-transparent px-2 text-center text-[15px] font-medium text-[oklch(0.48_0.12_248)] underline-offset-4 transition-colors hover:text-[oklch(0.40_0.12_252)] hover:underline focus-visible:text-[oklch(0.40_0.12_252)] focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.48_0.12_248)] aria-expanded:underline"

function ParentCardDescription({ participation }: { participation: string }) {
  return (
    <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted-foreground">
      Register as {participation} for{" "}
      <span className="font-medium text-foreground">Parenting in the Age of AI</span>. Registration
      also includes the Autumn Parenting the Tech-Savvy Child recordings.
    </p>
  )
}

export function PathwayCards() {
  const share = useInvitationShare()

  return (
    <section id="access" className="scroll-mt-24 bg-background py-24 lg:py-32">
      <div className="mx-auto min-w-0 max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-accent">
            How you can join
          </p>
          <h2 className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Join your way
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Join through a participating school or workplace, or register independently if neither
            is currently participating. If your school or workplace has not yet joined, you can
            send them a ready-written message.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            PATI takes a systems-based approach. Working through schools and workplaces helps
            create a shared understanding and a more consistent way of supporting families around
            technology.
          </p>
        </div>

        <div className="mt-14 grid min-w-0 grid-cols-1 items-stretch gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-10">
          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">School parent</h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €14.95
            </p>
            <ParentCardDescription participation="a school parent" />
            <Button asChild className={`mt-8 ${cardActionClass}`}>
              <Link href="/register/ai/school-parent">Register through my school</Link>
            </Button>
            <div className="mt-1 flex h-11 min-w-0 items-center">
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

          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Workplace parent
            </h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €24.95
            </p>
            <ParentCardDescription participation="a workplace parent" />
            <Button asChild className={`mt-8 ${cardActionClass}`}>
              <Link href="/register/ai/organisation-user">Register through my work</Link>
            </Button>
            <div className="mt-1 flex h-11 min-w-0 items-center">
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

          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Independent parent
            </h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €79.95
            </p>
            <ParentCardDescription participation="an independent parent" />
            <Button asChild className={`mt-8 ${cardActionClass}`}>
              <Link href="/register/ai/parent">Register independently</Link>
            </Button>
            <div className="mt-1 hidden h-11 lg:block" aria-hidden="true" />
          </article>
        </div>

        {share.panel ? (
          <div className="mx-auto mt-8 w-full min-w-0 max-w-3xl lg:mt-10">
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
