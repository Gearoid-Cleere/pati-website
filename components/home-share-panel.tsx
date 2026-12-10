"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { invitationMailto } from "@/lib/home-invitations"

type HomeSharePanelProps = {
  open: boolean
  panelId: string
  title: string
  introduction: string
  subject: string
  message: string
  onClose: () => void
}

const invitationPanelClass =
  "min-w-0 max-w-full scroll-mt-28 rounded-xl border border-[oklch(0.62_0.05_190)] bg-[oklch(0.91_0.028_195)] p-5 text-left text-foreground sm:p-6"

const invitationMessageClass =
  "whitespace-pre-wrap break-words text-[15px] leading-relaxed text-foreground select-text"

export function HomeSharePanel({
  open,
  panelId,
  title,
  introduction,
  subject,
  message,
  onClose,
}: HomeSharePanelProps) {
  const titleId = useId()
  const copyChoiceId = useId()
  const copyHelpId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)
  const [copyPati, setCopyPati] = useState(false)

  useEffect(() => {
    if (!open) return
    headingRef.current?.focus()
  }, [open, title])

  useEffect(() => {
    if (!open) {
      setCopied(false)
      setCopyFailed(false)
      setCopyPati(false)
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
      className={invitationPanelClass}
    >
      <div className="flex items-start justify-between gap-3">
        <h4
          ref={headingRef}
          id={titleId}
          tabIndex={-1}
          className="text-lg font-semibold tracking-tight text-foreground focus:outline-none"
        >
          {title}
        </h4>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close invitation"
          className="shrink-0 rounded-sm px-1 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Close
        </button>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-foreground">{introduction}</p>
      <div className="mt-4 rounded-lg border border-[oklch(0.86_0.018_195)] bg-card p-4 sm:p-5">
        <p className={invitationMessageClass}>{message}</p>
      </div>
      <div className="mt-4 max-w-xl">
        <label
          htmlFor={copyChoiceId}
          className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md py-1 focus-within:outline-none"
        >
          <input
            id={copyChoiceId}
            type="checkbox"
            checked={copyPati}
            aria-describedby={copyHelpId}
            onChange={(event) => setCopyPati(event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-border accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <span>
            <span className="block text-[15px] font-medium leading-snug text-foreground">
              Copy PATI on this email (optional)
            </span>
            <span id={copyHelpId} className="mt-1 block text-sm leading-relaxed text-muted-foreground">
              This helps PATI know that your school or workplace has been contacted.
            </span>
          </span>
        </label>
      </div>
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
          <a href={invitationMailto(subject, message, copyPati)}>Email message</a>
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
