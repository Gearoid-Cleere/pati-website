import type { ReactNode } from "react"
import { RESEARCH_REPORT_PDF, RESEARCH_REPORT_PDF_LABEL } from "@/lib/research-report"
import { cn } from "@/lib/utils"

export function ResearchPdfLink({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={RESEARCH_REPORT_PDF}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-md px-5 text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        className,
      )}
    >
      {children}
      <span className="sr-only">{RESEARCH_REPORT_PDF_LABEL}</span>
    </a>
  )
}
