"use client"

import { useEffect, useId, useRef, useState } from "react"
import { HomeSharePanel } from "@/components/home-share-panel"
import {
  SCHOOL_INVITATION_SUBJECT,
  WORKPLACE_INVITATION_SUBJECT,
  schoolInvitationMessage,
  workplaceInvitationMessage,
} from "@/lib/home-invitations"

export type ShareTarget = "school" | "workplace"

const advocacyLinkClass =
  "inline-flex min-h-11 items-center rounded-sm text-left text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

export function useInvitationShare() {
  const panelId = useId()
  const schoolButtonRef = useRef<HTMLButtonElement>(null)
  const workplaceButtonRef = useRef<HTMLButtonElement>(null)
  const openPanelRef = useRef<ShareTarget | null>(null)
  const scrollYRef = useRef(0)
  const [origin, setOrigin] = useState("")
  const [openPanel, setOpenPanel] = useState<ShareTarget | null>(null)

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  useEffect(() => {
    const previous = openPanelRef.current
    openPanelRef.current = openPanel
    if (!previous || openPanel) return
    const button = previous === "school" ? schoolButtonRef.current : workplaceButtonRef.current
    button?.focus({ preventScroll: true })
    window.scrollTo(0, scrollYRef.current)
  }, [openPanel])

  function togglePanel(target: ShareTarget) {
    if (openPanel === null) scrollYRef.current = window.scrollY
    setOpenPanel((current) => (current === target ? null : target))
  }

  function closePanel() {
    setOpenPanel(null)
  }

  const panel =
    openPanel === null
      ? null
      : openPanel === "school"
        ? {
            title: "Help bring PATI to your school",
            introduction:
              "Share this ready-written message with your school principal or Parents’ Association.",
            subject: SCHOOL_INVITATION_SUBJECT,
            message: origin ? schoolInvitationMessage(origin) : "",
          }
        : {
            title: "Help bring PATI to your workplace",
            introduction: "Share this ready-written message with your manager or HR team.",
            subject: WORKPLACE_INVITATION_SUBJECT,
            message: origin ? workplaceInvitationMessage(origin) : "",
          }

  return {
    panelId,
    schoolButtonRef,
    workplaceButtonRef,
    openPanel,
    togglePanel,
    closePanel,
    panel,
  }
}

export function InvitationPanel({
  panelId,
  openPanel,
  panel,
  onClose,
}: {
  panelId: string
  openPanel: ShareTarget | null
  panel: {
    title: string
    introduction: string
    subject: string
    message: string
  } | null
  onClose: () => void
}) {
  if (!openPanel || !panel) return null

  return (
    <HomeSharePanel
      key={openPanel}
      open
      panelId={panelId}
      title={panel.title}
      introduction={panel.introduction}
      subject={panel.subject}
      message={panel.message}
      onClose={onClose}
    />
  )
}

export function RouteAdvocacy() {
  const share = useInvitationShare()

  return (
    <div className="mt-8">
      <p className="text-[15px] font-medium text-foreground">
        School or workplace not participating yet?
      </p>
      <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
        <button
          ref={share.schoolButtonRef}
          type="button"
          className={advocacyLinkClass}
          aria-expanded={share.openPanel === "school"}
          aria-controls={share.panelId}
          onClick={() => share.togglePanel("school")}
        >
          Ask my school to join →
        </button>
        <button
          ref={share.workplaceButtonRef}
          type="button"
          className={advocacyLinkClass}
          aria-expanded={share.openPanel === "workplace"}
          aria-controls={share.panelId}
          onClick={() => share.togglePanel("workplace")}
        >
          Ask my workplace to join →
        </button>
      </div>
      {share.panel ? (
        <div className="mt-6 max-w-3xl">
          <InvitationPanel
            panelId={share.panelId}
            openPanel={share.openPanel}
            panel={share.panel}
            onClose={share.closePanel}
          />
        </div>
      ) : null}
    </div>
  )
}
