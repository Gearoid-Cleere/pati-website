"use client"

import { useEffect, useId, useState } from "react"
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
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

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
      className="mt-5 rounded-xl border border-border/70 bg-background p-4 text-left"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 id={titleId} className="text-sm font-medium text-foreground">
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
      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
        {message}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button type="button" onClick={copyMessage} className="h-11 text-[15px]">
          {copied ? "Message copied" : "Copy message"}
        </Button>
        <Button asChild variant="outline" className="h-11 text-[15px]">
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
