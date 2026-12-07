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
    question: "Which registration route should I use?",
    answer:
      "Register independently for €79.95 if you are joining directly with PATI. Register through your school for €14.95 if your school is participating in the 2026/27 programme. Use your workplace invitation if your employer or organisation has supplied one.",
  },
  {
    question: "What does my registration include?",
    answer:
      "It includes the Autumn Parenting the Tech-Savvy Child recordings, four live Parenting in the Age of AI evenings, the Spring programme recordings, and relevant access until 30 June 2027. The price depends on your route. The €24.95 workplace price is not available as a public checkout.",
  },
  {
    question: "What if I already paid €14.95 through my school in Autumn?",
    answer:
      "If you registered and paid €14.95 through an Annual Partner school for the Autumn programme, you do not need to register or pay again for Spring access. PATI provides that access separately.",
  },
  {
    question: "What if my school is not participating?",
    answer: "You can register independently for €79.95. You can also read",
    schoolLink: true,
  },
  {
    question: "How does workplace registration work?",
    answer:
      "Use the private organisation-specific invitation supplied internally by your workplace. That link is how you register and pay. There is no public workplace checkout.",
  },
  {
    question: "Are the sessions live and are recordings available?",
    answer:
      "Yes. Parenting in the Age of AI is delivered live online over four Tuesday evenings, beginning 19 January 2027 at 7:00pm Ireland time. Recordings are included with registration.",
  },
  {
    question: "How long will I have access?",
    answer: "Relevant programme access continues until 30 June 2027.",
  },
  {
    question: "Is the programme delivered directly to children?",
    answer:
      "No. PATI educates parents and adult participants. It does not deliver this programme directly to children.",
  },
]

export function ParentsFaq() {
  return (
    <section aria-labelledby="parents-faq-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
        <h2
          id="parents-faq-heading"
          className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Questions parents ask
        </h2>
        <Accordion type="single" collapsible className="mt-6 space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="rounded-xl border border-border/60 bg-card px-5"
            >
              <AccordionTrigger className="py-4 text-left text-[15px] font-medium text-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-[15px] leading-relaxed text-muted-foreground">
                {faq.answer}
                {faq.schoolLink ? (
                  <>
                    {" "}
                    <Link href="/schools" className="font-medium text-foreground underline-offset-4 hover:underline">
                      how PATI works with schools
                    </Link>
                    .
                  </>
                ) : null}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
