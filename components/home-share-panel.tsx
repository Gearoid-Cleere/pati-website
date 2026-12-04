"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { invitationMailto } from "@/lib/home-invitations"

type HomeSharePanelProps = {
  open: boolean
  panelId: string
  title: string
  subject: string
  message: string
  onClose: () => void
}

export function HomeSharePanel({
  open,
  panelId,
  title,
  subject,
  message,
  onClose,
}: HomeSharePanelProps) {
  const titleId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  useEffect(() => {
    if (!open) return
    headingRef.current?.focus()
  }, [open, title])

  useEffect(() => {
    if (!open) {
      setCopied(false)
      setCopyFailed(false)
      return
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open, onClose])

  if (!open) return null

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setCopyFailed(false)
    } catch {
      setCopied(false)
      setCopyFailed(true)
    }
  }

  return (
    <div
      id={panelId}
      role="region"
      aria-labelledby={titleId}
      className="min-w-0 max-w-full scroll-mt-28 rounded-xl border border-border/50 bg-muted/40 p-5 text-left sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <h4
          ref={headingRef}
          id={titleId}
          tabIndex={-1}
          className="rounded-sm text-base font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
        >
          {title}
        </h4>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close invitation"
          className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
        >
          Close
        </button>
      </div>
      <p className="mt-4 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-foreground">
        {message}
      </p>
      <div className="mt-4 flex min-w-0 flex-col gap-2 sm:flex-row">
        <Button
          type="button"
          onClick={copyMessage}
          className="h-auto min-h-11 max-w-full min-w-0 whitespace-normal break-words text-center text-[15px] leading-snug"
        >
          {copied ? "Message copied" : "Copy message"}
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-auto min-h-11 max-w-full min-w-0 whitespace-normal break-words text-center text-[15px] leading-snug"
        >
          <a href={invitationMailto(subject, message)}>Email message</a>
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied
          ? "Message copied"
          : copyFailed
            ? "Clipboard unavailable. The message above can be copied manually."
            : ""}
      </p>
      {copyFailed ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Clipboard access was unavailable. The message above can be copied manually.
        </p>
      ) : null}
    </div>
  )
}
