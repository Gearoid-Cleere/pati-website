"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is Parenting the Tech-Savvy Child still available?",
    answer:
      "Yes. The original Autumn 2026 live series has concluded, and the recordings remain available. Parenting in the Age of AI is PATI’s current live programme.",
  },
  {
    question: "How can I access the recordings?",
    answer:
      "The recordings form part of the current Parenting in the Age of AI participant bundle. Parents can join through a participating school, through a workplace, or independently.",
  },
  {
    question: "What is included in the current participant bundle?",
    answer:
      "The bundle includes the Parenting the Tech-Savvy Child recordings, four live Parenting in the Age of AI evenings, and the Spring programme recordings.",
  },
  {
    question: "How long is access available?",
    answer: "Relevant access continues until 30 June 2027.",
  },
  {
    question: "What does Parenting the Tech-Savvy Child cover?",
    answer:
      "It covers technology and childhood, boundaries, gaming, pornography, bullying, social media and anxiety, devices and family life, across eight modules.",
  },
  {
    question: "Is the programme delivered directly to children?",
    answer:
      "No. This is parent education. PATI does not deliver this programme directly to children.",
  },
]

export function ProgrammeFaq() {
  return (
    <section aria-labelledby="tech-savvy-faq-heading" className="bg-background py-8 lg:py-14 xl:py-[4.5rem]">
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
              <AccordionTrigger className="min-h-11 items-center py-4 text-left text-[15px] font-medium text-foreground hover:no-underline">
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
