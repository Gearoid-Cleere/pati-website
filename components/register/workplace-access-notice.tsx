import Link from "next/link"
import { Button } from "@/components/ui/button"
import { RegisterShell } from "@/components/register/register-shell"

export const workplaceAccessHeading = "Register through your workplace"
export const workplaceAccessBody =
  "This registration is available to parents and employees whose organisation participates in PATI. Please use the private registration link supplied by your workplace."
export const workplaceAccessFollowUp =
  "If your organisation has joined but you cannot find its registration link, contact the person who shared the PATI programme with you or contact PATI."

export function WorkplaceAccessNotice() {
  return (
    <RegisterShell eyebrow="Organisation participant" title={workplaceAccessHeading} description={workplaceAccessBody}>
      <div className="space-y-6">
        <p className="text-base leading-relaxed text-muted-foreground">{workplaceAccessFollowUp}</p>
        <Button asChild variant="outline" className="h-12 px-8 text-[15px]">
          <Link href="/contact">Contact PATI</Link>
        </Button>
      </div>
    </RegisterShell>
  )
}
