# Organisation participant invitation runbook

This is the internal process for issuing one PATI registration link to a participating organisation. It uses fictional names only. Do not record employer names, invitation links, tokens, Zoom URLs, or secrets in this document.

Zoom allows a limited number of source-tracking links on a webinar. Review this process before that limit becomes material.

## Before a link is issued

Confirm one of these:

- the organisation’s €999.95 annual registration has been paid by card; or
- an invoice request has been paid or otherwise approved.

An invoice request by itself does not create a participant link.

## Steps

1. Confirm the organisation’s payment or approved access.
2. Open the Zoom webinar for Parenting in the Age of AI.
3. Create a Source Tracking Link named for the organisation.
4. Copy the Zoom registration URL. It must be an `https` registration URL on `zoom.us` or a `zoom.us` subdomain, not an attendee join URL.
5. Run the invitation generator with the organisation’s display name, the offering `ageOfAi2027`, an expiry no later than 30 June 2027, the Zoom registration URL, and the site origin. The signing secret stays in the server environment. Do not pass it as an argument.

```bash
node --experimental-strip-types scripts/create-organisation-invitation.ts \
  --organisation "Northwind Example Ltd" \
  --offering ageOfAi2027 \
  --expires 2027-06-30 \
  --zoom-url "https://zoom.us/webinar/register/WN_example" \
  --origin "https://example.pati.test"
```

The command prints only the completed PATI invitation URL.

6. Open that PATI link and check the organisation name, Academic Year 2026/27, the €24.95 Spring entitlement, and that the link has not expired.
7. Send the PATI link to the organisation contact.
8. The organisation shares that one link internally.
9. The employee opens it and pays €24.95 to PATI.
10. After payment, the employee receives the organisation’s Zoom registration URL and registers with Zoom.
11. Zoom emails the employee their personal join link.

The PATI link is the eligibility and attribution control. The Zoom source-tracking URL attributes webinar registration. A Zoom tracking URL does not, by itself, show that the organisation has paid.

## Bearer link

The signed PATI invitation prevents alteration of the organisation, offering, expiry and Zoom registration URL. It does not prevent a recipient from forwarding the complete invitation link.

Organisation contacts should distribute it only through appropriate internal channels. PATI should not publish it on a public website or social-media channel.

The current implementation does not provide individual employee authentication. If a link is suspected of inappropriate public circulation, PATI should stop using it and review the safest replacement or revocation action before issuing another invitation.

The institutional price remains €999.95. The participant price remains €24.95. The proposed €499.95 organisation price is not part of this process.
