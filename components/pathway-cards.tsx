"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HomeSharePanel } from "@/components/home-share-panel"
import {
  SCHOOL_INVITATION_SUBJECT,
  WORKPLACE_INVITATION_SUBJECT,
  organisationContactMailto,
  schoolInvitationMessage,
  workplaceInvitationMessage,
} from "@/lib/home-invitations"

type ShareTarget = "school" | "workplace"

const cardActionClass =
  "h-auto min-h-11 w-full min-w-0 max-w-full whitespace-normal break-words text-center text-[15px] leading-snug"

const inviteActionClass =
  "inline-flex h-11 w-full min-w-0 items-center justify-center rounded-md bg-transparent px-2 text-center text-[15px] font-medium text-[oklch(0.48_0.12_248)] underline-offset-4 transition-colors hover:text-[oklch(0.40_0.12_252)] hover:underline focus-visible:text-[oklch(0.40_0.12_252)] focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.48_0.12_248)] aria-expanded:underline"

const sectionActionClass =
  "mt-4 h-auto min-h-11 max-w-full min-w-0 whitespace-normal break-words text-center text-[15px] leading-snug"

export function PathwayCards() {
  const panelId = useId()
  const schoolButtonRef = useRef<HTMLButtonElement>(null)
  const workplaceButtonRef = useRef<HTMLButtonElement>(null)
  const openPanelRef = useRef<ShareTarget | null>(null)
  const [origin, setOrigin] = useState("")
  const [openPanel, setOpenPanel] = useState<ShareTarget | null>(null)

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  useEffect(() => {
    const previous = openPanelRef.current
    openPanelRef.current = openPanel
    if (previous && openPanel === null) {
      const button = previous === "school" ? schoolButtonRef.current : workplaceButtonRef.current
      button?.focus()
    }
  }, [openPanel])

  function togglePanel(target: ShareTarget) {
    setOpenPanel((current) => (current === target ? null : target))
  }

  function closePanel() {
    setOpenPanel(null)
  }

  const schoolMessage = origin ? schoolInvitationMessage(origin) : ""
  const workplaceMessage = origin ? workplaceInvitationMessage(origin) : ""

  return (
    <section id="access" className="scroll-mt-24 bg-background py-24 lg:py-32">
      <div className="mx-auto min-w-0 max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-accent">
            How you can join
          </p>
          <h2 className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Join as a parent
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Join independently, through a participating school, or through your workplace. If your
            school or workplace is not yet participating, you can send them a ready-written
            message.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Families do not navigate technology in isolation. PATI works directly with parents and
            through the schools and workplaces around them.
          </p>
        </div>

        <div className="mt-14 grid min-w-0 grid-cols-1 items-stretch gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-10">
          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Independent parent
            </h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €79.95
            </p>
            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              Register directly for Parenting in the Age of AI. Registration also includes the
              Autumn Parenting the Tech-Savvy Child recordings.
            </p>
            <Button asChild className={`mt-8 ${cardActionClass}`}>
              <Link href="/register/ai/parent">Register independently</Link>
            </Button>
            <div className="mt-1 hidden h-11 lg:block" aria-hidden="true" />
          </article>

          <article className="flex min-w-0 max-w-full flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">School parent</h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €14.95
            </p>
            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              This price is for a parent whose school participates in PATI. Registration also
              includes the Autumn Parenting the Tech-Savvy Child recordings.
            </p>
            <Button asChild className={`mt-8 ${cardActionClass}`}>
              <Link href="/register/ai/school-parent">Register through my school</Link>
            </Button>
            <div className="mt-1 flex h-11 min-w-0 items-center">
              <button
                ref={schoolButtonRef}
                type="button"
                className={inviteActionClass}
                aria-expanded={openPanel === "school"}
                aria-controls={panelId}
                onClick={() => togglePanel("school")}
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
            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              This price is for a parent whose workplace participates in PATI. Registration also
              includes the Autumn Parenting the Tech-Savvy Child recordings.
            </p>
            <Button asChild className={`mt-8 ${cardActionClass}`}>
              <Link href="/register/ai/organisation-user">Register through my work</Link>
            </Button>
            <div className="mt-1 flex h-11 min-w-0 items-center">
              <button
                ref={workplaceButtonRef}
                type="button"
                className={inviteActionClass}
                aria-expanded={openPanel === "workplace"}
                aria-controls={panelId}
                onClick={() => togglePanel("workplace")}
              >
                Ask my work to join
              </button>
            </div>
          </article>
        </div>

        {openPanel ? (
          <div className="mx-auto mt-8 w-full min-w-0 max-w-3xl lg:mt-10">
            <HomeSharePanel
              key={openPanel}
              open
              panelId={panelId}
              title={
                openPanel === "school"
                  ? "Help bring PATI to your school"
                  : "Help bring PATI to your workplace"
              }
              introduction={
                openPanel === "school"
                  ? "Share this ready-written message with your school principal or Parents’ Association."
                  : "Share this ready-written message with your manager or HR team."
              }
              subject={
                openPanel === "school" ? SCHOOL_INVITATION_SUBJECT : WORKPLACE_INVITATION_SUBJECT
              }
              message={openPanel === "school" ? schoolMessage : workplaceMessage}
              onClose={closePanel}
            />
          </div>
        ) : null}

        <div className="mx-auto mt-16 max-w-3xl border-t border-border/60 pt-12 text-center lg:mt-20">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
            Representing a school or organisation?
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Schools and employers can arrange access for the parents in their community or
            workplace.
          </p>
          <div className="mt-8 grid min-w-0 grid-cols-1 gap-8 text-left sm:grid-cols-2">
            <div className="min-w-0">
              <p className="font-medium text-foreground">
                January School Programme Access — €199.95
              </p>
              <Button asChild variant="outline" className={sectionActionClass}>
                <Link href="/register/ai/school">Register your school</Link>
              </Button>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Already an Annual Partner school? Your January access is included—do not register
                again.
              </p>
            </div>
            <div className="min-w-0">
              <p className="font-medium text-foreground">Organisation access</p>
              <Button asChild variant="outline" className={sectionActionClass}>
                <a href={organisationContactMailto()}>Contact PATI</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
