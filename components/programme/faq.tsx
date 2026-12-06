"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How is the programme structured?",
    answer:
      "The programme runs over 4 weeks, with 4 live online sessions covering 8 modules — two modules in each session. Programme recordings included with your registration remain available until 30 June 2027.",
  },
  {
    question: "When does the next programme begin?",
    answer:
      "The next live programme is Parenting in the Age of AI, beginning Tuesday, 19 January 2027.",
  },
  {
    question: "Are the sessions live and online?",
    answer:
      "Yes. The programme is delivered live online. You join from home at the scheduled times.",
  },
  {
    question: "What if I miss a live session?",
    answer:
      "Programme recordings included with your registration remain available until 30 June 2027, so you can still follow the programme if you cannot attend live.",
  },
  {
    question: "Who delivers the programme?",
    answer:
      "The programme is delivered by Dr Richard Hogan, Family Psychotherapist and Co-Founder of the Parenting and Technology Institute (PATI).",
  },
  {
    question: "Who is the programme for?",
    answer:
      "PATI is for parents navigating technology, teenagers and family life. It is designed for parents of children across primary and secondary school age. Schools and organisations can also register so their communities can take part.",
  },
  {
    question: "What does registration include?",
    answer:
      "Registration includes the structured 8-module programme, 4 live online sessions, recordings, programme resources and materials, and joining information sent after registration.",
  },
  {
    question: "Which access option should I choose?",
    answer:
      "For Parenting in the Age of AI, independent parent registration is €79.95 and participating-school parent registration is €14.95, paid once. The Annual School Partnership is €499.95 and covers both live programme series. The Mid-Year School Partnership is €199.95 for the live Spring series in Academic Year 2026/27, with access until 30 June 2027. A Full Academic Year Partner school should not register or pay for it again. The existing organisation registration is €999.95. A January organisation participant registers for €24.95 and receives the Autumn recordings, the live January programme, and its recordings until 30 June 2027.",
  },
]

export function ProgrammeFaq() {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="rounded-xl border border-border/60 bg-card px-6"
              >
                <AccordionTrigger className="py-5 text-left font-medium text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
