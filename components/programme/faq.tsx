"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is Parenting the Tech-Savvy Child still live?",
    answer:
      "No. The Autumn 2026 live delivery has concluded. The four live online sessions were delivered between 29 September and 3 November 2026.",
  },
  {
    question: "Can I still access the recordings?",
    answer:
      "Yes. The recordings are included within the current Parenting in the Age of AI participant bundle.",
  },
  {
    question: "How long is recording access available?",
    answer: "Relevant access continues until 30 June 2027.",
  },
  {
    question: "What is PATI’s current live programme?",
    answer:
      "The current live programme is Parenting in the Age of AI. It begins on Tuesday, 19 January 2027.",
  },
  {
    question: "What does Parenting the Tech-Savvy Child cover?",
    answer:
      "It covers technology and childhood, boundaries, gaming, online content, bullying, social media and anxiety, devices and family life, across eight modules.",
  },
  {
    question: "Is the programme delivered directly to children?",
    answer:
      "No. This is parent education. PATI does not deliver this programme directly to children.",
  },
]

export function ProgrammeFaq() {
  return (
    <section aria-labelledby="tech-savvy-faq-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
        <h2
          id="tech-savvy-faq-heading"
          className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Questions about this programme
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
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
