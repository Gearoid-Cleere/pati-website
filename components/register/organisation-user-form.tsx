"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCheckoutSubmit } from "@/components/register/start-checkout"
import { OFFERING_AGE_OF_AI } from "@/lib/programme-id"
import { ORGANISATION_PARTICIPANT_PRICE_LABEL } from "@/lib/registration"

export function OrganisationUserForm({
  organisationName,
  invitation,
}: {
  organisationName: string
  invitation: string
}) {
  const { isSubmitting, error, submit } = useCheckoutSubmit()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    await submit({
      journey: "organisationUser",
      offering: OFFERING_AGE_OF_AI,
      firstName: String(data.get("firstName") || ""),
      lastName: String(data.get("lastName") || ""),
      email: String(data.get("email") || ""),
      organisationName,
      invitation,
      termsAccepted: data.get("termsAccepted") === "on",
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div>
        <p className="text-sm font-medium text-foreground">Organisation</p>
        <p className="mt-1.5 text-base text-foreground">{organisationName}</p>
      </div>

      <div>
        <Label htmlFor="firstName">First name</Label>
        <Input
          id="firstName"
          name="firstName"
          required
          maxLength={200}
          className="mt-1.5"
          autoComplete="given-name"
        />
      </div>

      <div>
        <Label htmlFor="lastName">Last name</Label>
        <Input
          id="lastName"
          name="lastName"
          required
          maxLength={200}
          className="mt-1.5"
          autoComplete="family-name"
        />
      </div>

      <div>
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          maxLength={200}
          className="mt-1.5"
          autoComplete="email"
        />
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
        <input
          type="checkbox"
          name="termsAccepted"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-border"
        />
        <span>
          I agree to the{" "}
          <Link href="/terms" className="text-foreground underline-offset-4 hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-foreground underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Continuing to payment..." : `Continue to payment · ${ORGANISATION_PARTICIPANT_PRICE_LABEL}`}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        You will be redirected to Stripe to complete payment of {ORGANISATION_PARTICIPANT_PRICE_LABEL}.
        Card details are not collected on this website.
      </p>
    </form>
  )
}
