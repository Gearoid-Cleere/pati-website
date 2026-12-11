"use client"

import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What does the €999.95 organisation payment provide?",
    answer:
      "It is the Annual Organisation Partnership for the 2026/27 programme year. It covers both parent-education series, the organisation-specific employee invitation, and PATI-managed registration and delivery. Participating employees or parents still register individually for €24.95.",
  },
  {
    question: "Why does each participant also pay €24.95?",
    answer:
      "The organisation payment establishes the partnership. Participation is optional. Each employee parent who chooses to join pays €24.95 to PATI through the private link. The organisation does not pay or collect those individual registrations.",
  },
  {
    question: "What does the participant receive?",
    answer:
      "The Autumn Parenting the Tech-Savvy Child recordings, four live Parenting in the Age of AI evenings, the Spring programme recordings, and relevant access until 30 June 2027.",
  },
  {
    question: "What does the organisation need to do?",
    answer:
      "Register the organisation and pay by card or request an invoice. Once payment or approval is confirmed, share the private participant link PATI provides. PATI manages individual registration, joining information, programme access and recordings.",
  },
  {
    question: "What does PATI manage?",
    answer:
      "PATI manages registration, participant payment, programme access, live delivery, recordings and participant communications.",
  },
  {
    question: "How does the private employee invitation work?",
    answer:
      "PATI issues one signed link for your organisation. You share that link internally. It opens the €24.95 registration for your organisation only. The public workplace page does not offer that checkout.",
  },
  {
    question: "Can the private link be forwarded?",
    answer:
      "The signature prevents changes to the organisation, programme, expiry and Zoom registration URL. Anyone who has the complete link can forward it. Share it through your organisation’s internal channels. It is not an individual employee login.",
  },
  {
    question: "When is the employee link issued?",
    answer:
      "PATI prepares it after the €999.95 registration is paid, or after an invoice request is paid or approved. Requesting an invoice does not itself issue the employee link.",
  },
  {
    question: "Can the organisation request an invoice?",
    answer:
      "Yes. The organisation registration form accepts card payment and an invoice request. PATI issues the invoice separately. The employee invitation follows once payment or approval is confirmed.",
  },
  {
    question: "How long are recordings available?",
    answer:
      "Relevant recordings included with a participant registration remain available until 30 June 2027.",
  },
  {
    question: "Does the organisation receive employee payment or registration data?",
    answer:
      "PATI collects each participant’s name and email so it can provide access and programme communications. The organisation registration does not send the employer a list of who registered or what they paid.",
  },
  {
    question: "Is this programme delivered directly to children?",
    answer:
      "No. PATI educates parents and adult participants. It does not deliver this programme directly to children.",
  },
  {
    question: "What if our organisation is a community group rather than an employer?",
    answer:
      "Contact PATI before registering if you are a community group, sports club or youth service, so the right arrangement can be confirmed.",
  },
]

export function OrganisationsFaq() {
  return (
    <section aria-labelledby="organisation-faq-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
        <h2
          id="organisation-faq-heading"
          className="text-center font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Questions organisations ask
        </h2>
        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="rounded-xl border border-border/60 bg-card px-6"
            >
              <AccordionTrigger className="min-h-11 items-center py-4 text-left font-medium text-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-center text-[15px] text-muted-foreground">
          <Link href="/contact" className="font-medium text-foreground underline-offset-4 hover:underline">
            Contact PATI
          </Link>
        </p>
      </div>
    </section>
  )
}
