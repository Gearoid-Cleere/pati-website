export const PROGRAMME_INFORMATION_PATH = "/programme/parenting-in-the-age-of-ai"

export const SCHOOL_INVITATION_SUBJECT = "Parenting in the Age of AI for our school"
export const WORKPLACE_INVITATION_SUBJECT = "Parenting in the Age of AI for our workplace"
export const ORGANISATION_CONTACT_EMAIL = "info@parentingandtechnologyinstitute.com"
export const ORGANISATION_CONTACT_SUBJECT = "Parenting in the Age of AI — organisation access"

export function programmeInformationUrl(origin: string): string {
  return `${origin.replace(/\/$/, "")}${PROGRAMME_INFORMATION_PATH}`
}

export function schoolInvitationMessage(origin: string): string {
  return [
    "Hello,",
    "",
    "I would like our school to take part in Parenting in the Age of AI from the Parenting and Technology Institute. The programme begins on Tuesday 19 January 2027 and is for parents.",
    "",
    `You can find information about the programme here: ${programmeInformationUrl(origin)}`,
    "",
    "Thank you",
  ].join("\n")
}

export function workplaceInvitationMessage(origin: string): string {
  return [
    "Hello,",
    "",
    "I would like our workplace to take part in Parenting in the Age of AI from the Parenting and Technology Institute. The programme begins on Tuesday 19 January 2027 and supports parents in the workplace.",
    "",
    `You can find information about the programme here: ${programmeInformationUrl(origin)}`,
    "",
    "To discuss workplace access with PATI, please contact info@parentingandtechnologyinstitute.com.",
    "",
    "Thank you",
  ].join("\n")
}

export function invitationMailto(subject: string, body: string): string {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function organisationContactMailto(): string {
  return `mailto:${ORGANISATION_CONTACT_EMAIL}?subject=${encodeURIComponent(ORGANISATION_CONTACT_SUBJECT)}`
}
