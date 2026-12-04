import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  ORGANISATION_CONTACT_SUBJECT,
  SCHOOL_INVITATION_SUBJECT,
  WORKPLACE_INVITATION_SUBJECT,
  invitationMailto,
  organisationContactMailto,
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
        "Hello,",
        "",
        "I would like our school to take part in Parenting in the Age of AI from the Parenting and Technology Institute. The programme begins on Tuesday 19 January 2027 and is for parents.",
        "",
        "You can find information about the programme here: https://preview.example.test/programme/parenting-in-the-age-of-ai",
        "",
        "Thank you",
      ].join("\n"),
    )
    assert.equal(SCHOOL_INVITATION_SUBJECT, "Parenting in the Age of AI for our school")
    assert.equal(message.includes("€499.95"), false)
    assert.equal(message.includes("€999.95"), false)
    assert.equal(message.includes("/register/organisation"), false)
  })

  it("builds the workplace invitation without an organisation checkout or price", () => {
    const message = workplaceInvitationMessage(origin)
    assert.match(message, /supports parents in the workplace/)
    assert.match(message, /info@parentingandtechnologyinstitute.com/)
    assert.match(
      message,
      /https:\/\/preview\.example\.test\/programme\/parenting-in-the-age-of-ai/,
    )
    assert.equal(WORKPLACE_INVITATION_SUBJECT, "Parenting in the Age of AI for our workplace")
    assert.equal(message.includes("€499.95"), false)
    assert.equal(message.includes("€999.95"), false)
    assert.equal(message.includes("/register/organisation"), false)
    assert.equal(message.toLowerCase().includes("club"), false)
  })

  it("opens the parent email application with an empty recipient", () => {
    const href = invitationMailto(
      SCHOOL_INVITATION_SUBJECT,
      schoolInvitationMessage(origin),
    )
    assert.equal(href.startsWith("mailto:?subject="), true)
    assert.equal(href.includes("mailto:info@"), false)
    assert.match(href, /subject=Parenting%20in%20the%20Age%20of%20AI%20for%20our%20school/)
    assert.match(href, /body=Hello%2C/)
  })

  it("uses the viewed origin for the programme information link", () => {
    assert.equal(
      programmeInformationUrl("https://www.parentingandtechnologyinstitute.com/"),
      "https://www.parentingandtechnologyinstitute.com/programme/parenting-in-the-age-of-ai",
    )
  })

  it("contacts PATI about organisation access without stating a price", () => {
    const href = organisationContactMailto()
    assert.equal(
      href,
      `mailto:info@parentingandtechnologyinstitute.com?subject=${encodeURIComponent(ORGANISATION_CONTACT_SUBJECT)}`,
    )
    assert.equal(href.includes("499.95"), false)
    assert.equal(href.includes("999.95"), false)
    assert.equal(href.includes("/register/organisation"), false)
  })
})
