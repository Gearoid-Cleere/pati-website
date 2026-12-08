import type { Metadata } from "next"
import { WorkplaceAccessNotice } from "@/components/register/workplace-access-notice"

export const metadata: Metadata = {
  title: "Register through your workplace | PATI",
  robots: { index: false, follow: false },
}

export default function RegisterAiOrganisationUserPage() {
  return <WorkplaceAccessNotice guided />
}
