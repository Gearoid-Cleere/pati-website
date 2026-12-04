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
    "Dear Principal / Parents’ Association Chair,",
    "",
    "I would like to suggest that our school take part in Parenting in the Age of AI, a parent programme from the Parenting and Technology Institute (PATI).",
    "",
    "The programme offers practical, expert-led guidance to help parents understand artificial intelligence and support their children as technology continues to change. Making it available through our school would give parents a shared source of information and support.",
    "",
    "The programme begins on Tuesday 19 January 2027.",
    "",
    `Further information: ${programmeInformationUrl(origin)}`,
    "",
    "Would you consider making this available to our parent community?",
    "",
    "Kind regards,",
  ].join("\n")
}

export function workplaceInvitationMessage(origin: string): string {
  return [
    "Dear Manager / HR Team,",
    "",
    "I would like to suggest that our workplace take part in Parenting in the Age of AI, a parent programme from the Parenting and Technology Institute (PATI).",
    "",
    "The programme offers practical, expert-led guidance to help parents understand artificial intelligence and support their children as technology continues to change. It could be a valuable support for working parents balancing the demands of work and family life.",
    "",
    "The programme begins on Tuesday 19 January 2027.",
    "",
    `Further information: ${programmeInformationUrl(origin)}`,
    "",
    "To discuss workplace access with PATI, please contact info@parentingandtechnologyinstitute.com.",
    "",
    "Would you consider making this available to parents in our workplace?",
    "",
    "Kind regards,",
  ].join("\n")
}

export function invitationMailto(subject: string, body: string): string {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function organisationContactMailto(): string {
  return `mailto:${ORGANISATION_CONTACT_EMAIL}?subject=${encodeURIComponent(ORGANISATION_CONTACT_SUBJECT)}`
}
