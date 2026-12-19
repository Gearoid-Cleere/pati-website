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
      "It is the Annual Organisation Partnership for the 2026/27 programme year. It covers both parent-education series, the organisation-specific employee invitation, and PATI-managed registration and delivery. Participating employees or parents still register individually for €24.95. The organisation registration form accepts card payment and an invoice request. PATI issues the invoice separately. The employee invitation follows once payment or approval is confirmed. Requesting an invoice does not itself issue the employee link.",
  },
  {
    question: "Why does each participant register separately for €24.95?",
    answer:
      "The organisation payment establishes the partnership. Participation is optional. Each employee parent who chooses to join pays €24.95 to PATI through the private link. The organisation does not pay or collect those individual registrations.",
  },
  {
    question: "What does the participant receive?",
    answer:
      "The Autumn Parenting the Tech-Savvy Child recordings, four live Parenting in the Age of AI evenings, the Spring programme recordings, and relevant access until 30 June 2027. PATI educates parents and adult participants. It does not deliver this programme directly to children.",
  },
  {
    question: "What does PATI manage and what does the organisation need to do?",
    answer:
      "Register the organisation and pay by card or request an invoice. Once payment or approval is confirmed, share the private participant link PATI provides. PATI manages individual registration, participant payment, joining information, programme access, live delivery, recordings and participant communications. If you are a community group, sports club or youth service rather than an employer, contact PATI before registering so the right arrangement can be confirmed.",
  },
  {
    question: "How does the private employee route work?",
    answer:
      "PATI issues one signed link for your organisation after the €999.95 registration is paid, or after an invoice request is paid or approved. You share that link internally. It opens the €24.95 registration for your organisation only. The public workplace page does not offer that checkout. The signature prevents changes to the organisation, programme, expiry and Zoom registration URL. Anyone who has the complete link can forward it. Share it through your organisation’s internal channels. It is not an individual employee login.",
  },
  {
    question: "What participant information does the organisation receive?",
    answer:
      "PATI collects each participant’s name and email so it can provide access and programme communications. The organisation registration does not send the employer a list of who registered or what they paid.",
  },
  {
    question: "How long are recordings and partnership access available?",
    answer:
      "Relevant recordings and partnership access included with a participant registration remain available until 30 June 2027.",
  },
]

export function OrganisationsFaq() {
  return (
    <section aria-labelledby="organisation-faq-heading" className="bg-secondary/20 py-10 lg:py-12">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
        <h2
          id="organisation-faq-heading"
          className="text-center font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Questions organisations ask
        </h2>
        <Accordion type="single" collapsible className="mt-6 space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="rounded-xl border border-border/60 bg-card px-5 sm:px-6"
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
        <p className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Talk to PATI
          </Link>
        </p>
      </div>
    </section>
  )
}
