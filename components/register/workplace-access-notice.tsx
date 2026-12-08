import Link from "next/link"
import { Button } from "@/components/ui/button"
import { RegisterShell } from "@/components/register/register-shell"

export const workplaceAccessHeading = "Register through your workplace"
export const workplaceAccessBody =
  "This registration is available to parents and employees whose organisation participates in PATI. Please use the private registration link supplied by your workplace."
export const workplaceAccessFollowUp =
  "If your organisation has joined but you cannot find its registration link, contact the person who shared the PATI programme with you or contact PATI."

export function WorkplaceAccessNotice({ guided = false }: { guided?: boolean }) {
  if (!guided) {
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

  return (
    <RegisterShell
      eyebrow="Organisation participant"
      title={workplaceAccessHeading}
      description="This pathway is for parents and employees of participating organisations."
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-primary/20 bg-secondary p-6 shadow-sm sm:p-7">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Use your workplace registration link
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Your organisation will provide a private registration link. Open that link to access the
            registration form and continue to the €24.95 payment.
          </p>
        </div>
        <p className="text-base leading-relaxed text-muted-foreground">
          If you cannot find the link, contact the person who shared the PATI programme with you or
          contact PATI.
        </p>
        <Button asChild variant="default" className="h-12 px-8 text-[15px]">
          <Link href="/contact">Contact PATI</Link>
        </Button>
      </div>
    </RegisterShell>
  )
}
