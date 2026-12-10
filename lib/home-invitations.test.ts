import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  SCHOOL_INVITATION_SUBJECT,
  WORKPLACE_INVITATION_SUBJECT,
  invitationMailto,
  programmeInformationUrl,
  schoolInvitationMessage,
  workplaceInvitationMessage,
} from "./home-invitations.ts"

const origin = "https://preview.example.test"

describe("homepage invitation messages", () => {
  it("builds the school invitation from the current site origin", () => {
    const message = schoolInvitationMessage(origin)
    assert.equal(
      message,
      [
        "Dear Principal / Parents’ Association Chair,",
        "",
        "I would like to suggest that our school take part in Parenting in the Age of AI, a parent programme from the Parenting and Technology Institute (PATI).",
        "",
        "The programme offers practical, expert-led guidance to help parents understand artificial intelligence and support their children as technology continues to change. Making it available through our school would give parents a shared source of information and support.",
        "",
        "The programme begins on Tuesday 19 January 2027.",
        "",
        "Further information: https://preview.example.test/programme/parenting-in-the-age-of-ai",
        "",
        "Would you consider making this available to our parent community?",
        "",
        "Kind regards,",
      ].join("\n"),
    )
    assert.match(message, /Dear Principal \/ Parents’ Association Chair,/)
    assert.match(message, /Parenting and Technology Institute \(PATI\)/)
    assert.equal(message.includes("Share this ready-written"), false)
    assert.equal(SCHOOL_INVITATION_SUBJECT, "Parenting in the Age of AI for our school")
    assert.equal(message.includes("€499.95"), false)
    assert.equal(message.includes("€999.95"), false)
    assert.equal(message.includes("€"), false)
    assert.equal(message.includes("/register/organisation"), false)
  })

  it("builds the workplace invitation without an organisation checkout or price", () => {
    const message = workplaceInvitationMessage(origin)
    assert.equal(
      message,
      [
        "Dear Manager / HR Team,",
        "",
        "I would like to suggest that our workplace take part in Parenting in the Age of AI, a parent programme from the Parenting and Technology Institute (PATI).",
        "",
        "The programme offers practical, expert-led guidance to help parents understand artificial intelligence and support their children as technology continues to change. It could be a valuable support for working parents balancing the demands of work and family life.",
        "",
        "The programme begins on Tuesday 19 January 2027.",
        "",
        "Further information: https://preview.example.test/programme/parenting-in-the-age-of-ai",
        "",
        "To discuss workplace access with PATI, please contact info@parentingandtechnologyinstitute.com.",
        "",
        "Would you consider making this available to parents in our workplace?",
        "",
        "Kind regards,",
      ].join("\n"),
    )
    assert.match(message, /Dear Manager \/ HR Team,/)
    assert.match(message, /Parenting and Technology Institute \(PATI\)/)
    assert.match(message, /info@parentingandtechnologyinstitute.com/)
    assert.match(
      message,
      /https:\/\/preview\.example\.test\/programme\/parenting-in-the-age-of-ai/,
    )
    assert.equal(message.includes("Share this ready-written"), false)
    assert.equal(WORKPLACE_INVITATION_SUBJECT, "Parenting in the Age of AI for our workplace")
    assert.equal(message.includes("€499.95"), false)
    assert.equal(message.includes("€999.95"), false)
    assert.equal(message.includes("€"), false)
    assert.equal(message.includes("/register/organisation"), false)
    assert.equal(message.toLowerCase().includes("club"), false)
  })

  it("opens the parent email application with an empty recipient", () => {
    const schoolHref = invitationMailto(
      SCHOOL_INVITATION_SUBJECT,
      schoolInvitationMessage(origin),
    )
    assert.equal(schoolHref.startsWith("mailto:?subject="), true)
    assert.equal(schoolHref.includes("mailto:info@"), false)
    assert.match(schoolHref, /subject=Parenting%20in%20the%20Age%20of%20AI%20for%20our%20school/)
    assert.match(schoolHref, /body=Dear%20Principal/)
    assert.equal(schoolHref.includes("Share%20this%20ready-written"), false)
    assert.equal(schoolHref.includes("&cc="), false)
    assert.equal(schoolHref.includes("bcc="), false)

    const workplaceHref = invitationMailto(
      WORKPLACE_INVITATION_SUBJECT,
      workplaceInvitationMessage(origin),
    )
    assert.equal(workplaceHref.startsWith("mailto:?subject="), true)
    assert.equal(workplaceHref.includes("mailto:info@"), false)
    assert.match(
      workplaceHref,
      /subject=Parenting%20in%20the%20Age%20of%20AI%20for%20our%20workplace/,
    )
    assert.match(workplaceHref, /body=Dear%20Manager/)
    assert.match(workplaceHref, /info%40parentingandtechnologyinstitute.com/)
    assert.equal(workplaceHref.includes("Share%20this%20ready-written"), false)
    assert.equal(workplaceHref.includes("&cc="), false)
    assert.equal(workplaceHref.includes("bcc="), false)
  })

  it("adds a visible CC only when the parent chooses to copy PATI", () => {
    const message = schoolInvitationMessage(origin)
    const off = invitationMailto(SCHOOL_INVITATION_SUBJECT, message, false)
    const on = invitationMailto(SCHOOL_INVITATION_SUBJECT, message, true)

    assert.equal(off.includes("&cc="), false)
    assert.equal(off.includes("bcc="), false)
    assert.equal(on.startsWith("mailto:?subject="), true)
    assert.equal(on.includes("bcc="), false)
    assert.match(on, /&cc=info%40parentingandtechnologyinstitute.com$/)
    assert.equal(on.includes(encodeURIComponent(message)), true)
  })

  it("uses the viewed origin for the programme information link", () => {
    assert.equal(
      programmeInformationUrl("https://www.parentingandtechnologyinstitute.com/"),
      "https://www.parentingandtechnologyinstitute.com/programme/parenting-in-the-age-of-ai",
    )
  })
})
