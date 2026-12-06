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
      ? "h-auto min-h-12 w-full whitespace-normal border-primary-foreground/40 bg-transparent px-5 py-3 text-center text-[15px] leading-snug text-primary-foreground"
      : "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug"

  if (!ready) {
    return (
      <>
        <Button
          type="button"
          disabled
          aria-describedby={noteId}
          variant="outline"
          className={buttonClass}
        >
          Register your school{" "}
          <span className="whitespace-nowrap">· {MID_YEAR_SCHOOL_PRICE_LABEL}</span>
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

  const link = (
    <Link href="/register/ai/school">
      Register your school{" "}
      <span className="whitespace-nowrap">· {MID_YEAR_SCHOOL_PRICE_LABEL}</span>
    </Link>
  )

  if (tone === "band") {
    return (
      <Button
        asChild
        variant="outline"
        className={`${buttonClass} hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:ring-primary-foreground`}
      >
        {link}
      </Button>
    )
  }

  return (
    <Button asChild variant="outline" className={buttonClass}>
      {link}
    </Button>
  )
}
