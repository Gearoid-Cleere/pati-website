import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MID_YEAR_SCHOOL_PRICE_LABEL } from "@/lib/registration"

export function MidYearSchoolAction({
  ready,
  tone,
}: {
  ready: boolean
  tone: "card" | "band"
}) {
  const noteId = tone === "card" ? "mid-year-registration-note" : "mid-year-registration-note-close"
  const buttonClass =
    tone === "band"
      ? "h-auto min-h-12 w-full whitespace-normal bg-primary-foreground px-5 py-3 text-center text-[15px] leading-snug text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground"
      : "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

  const label = <>Register your school · {MID_YEAR_SCHOOL_PRICE_LABEL}</>

  if (!ready) {
    return (
      <>
        <Button
          type="button"
          disabled
          aria-describedby={noteId}
          variant={tone === "band" ? "secondary" : "default"}
          className={buttonClass}
        >
          {label}
        </Button>
        <p
          id={noteId}
          className={
            tone === "band"
              ? "text-sm leading-relaxed text-primary-foreground/80"
              : "mt-3 text-sm leading-relaxed text-muted-foreground"
          }
        >
          This {MID_YEAR_SCHOOL_PRICE_LABEL} registration is not available from this environment yet.
        </p>
      </>
    )
  }

  const link = <Link href="/register/ai/school">{label}</Link>

  if (tone === "band") {
    return (
      <Button asChild variant="secondary" className={buttonClass}>
        {link}
      </Button>
    )
  }

  return (
    <Button asChild className={buttonClass}>
      {link}
    </Button>
  )
}
