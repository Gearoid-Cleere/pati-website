"use client"

import { useEffect, useId, useState } from "react"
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

export function PathwayCards() {
  const schoolPanelId = useId()
  const workplacePanelId = useId()
  const [origin, setOrigin] = useState("")
  const [openPanel, setOpenPanel] = useState<ShareTarget | null>(null)

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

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
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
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

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-10">
          <article className="flex flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Independent parent
            </h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €79.95
            </p>
            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              Register directly for Parenting in the Age of AI. Your registration includes the
              Autumn Parenting the Tech-Savvy Child recordings, the live January programme, its
              recordings, and access until 30 June 2027.
            </p>
            <Button asChild className="mt-8 h-11 w-full text-[15px]">
              <Link href="/register/ai/parent">Register now</Link>
            </Button>
          </article>

          <article className="flex flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Through your school
            </h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €14.95 once
            </p>
            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              This price is for a parent whose school participates in PATI. It includes the Autumn
              recordings, the live January programme, its recordings, and access until 30 June
              2027.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Button asChild className="h-11 w-full text-[15px]">
                <Link href="/register/ai/school-parent">Register through my school</Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full text-[15px]"
                aria-expanded={openPanel === "school"}
                aria-controls={schoolPanelId}
                onClick={() => togglePanel("school")}
              >
                Ask my school to join
              </Button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Already paid €14.95 through an Annual Partner school in Autumn? You’re already
              covered for January—do not register or pay again.
            </p>
            <HomeSharePanel
              open={openPanel === "school"}
              panelId={schoolPanelId}
              title="Invite your school"
              subject={SCHOOL_INVITATION_SUBJECT}
              message={schoolMessage}
              onClose={closePanel}
            />
          </article>

          <article className="flex flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Through your workplace
            </h3>
            <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
              €24.95 once
            </p>
            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted-foreground">
              This price is for a parent or participant whose workplace or organisation
              participates in PATI. It includes the Autumn recordings, the live January programme,
              its recordings, and access until 30 June 2027.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Button asChild className="h-11 w-full text-[15px]">
                <Link href="/register/ai/organisation-user">Register through my organisation</Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full whitespace-normal text-[15px]"
                aria-expanded={openPanel === "workplace"}
                aria-controls={workplacePanelId}
                onClick={() => togglePanel("workplace")}
              >
                Ask my workplace or organisation to join
              </Button>
            </div>
            <HomeSharePanel
              open={openPanel === "workplace"}
              panelId={workplacePanelId}
              title="Invite your workplace"
              subject={WORKPLACE_INVITATION_SUBJECT}
              message={workplaceMessage}
              onClose={closePanel}
            />
          </article>
        </div>

        <div className="mx-auto mt-16 max-w-3xl border-t border-border/60 pt-12 text-center lg:mt-20">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
            Representing a school or organisation?
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Schools and employers can arrange access for the parents in their community or
            workplace.
          </p>
          <div className="mt-8 grid gap-8 text-left sm:grid-cols-2">
            <div>
              <p className="font-medium text-foreground">
                January School Programme Access — €199.95
              </p>
              <Button asChild variant="outline" className="mt-4 h-11 text-[15px]">
                <Link href="/register/ai/school">Register your school</Link>
              </Button>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Already an Annual Partner school? Your January access is included—do not register
                again.
              </p>
            </div>
            <div>
              <p className="font-medium text-foreground">Organisation access</p>
              <Button asChild variant="outline" className="mt-4 h-11 text-[15px]">
                <a href={organisationContactMailto()}>Contact PATI</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
