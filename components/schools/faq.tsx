"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What does the school need to do?",
    answer:
      "The school nominates a contact, shares the communications PATI supplies, encourages eligible staff to register, and helps parents identify the correct school-access route. It may also use the Parents’ Association and Board materials internally. The school does not need to develop the content, find speakers, collect parent payments, manage live-session access, or distribute recordings.",
  },
  {
    question: "What does PATI manage?",
    answer:
      "PATI creates and delivers the education, resources and parent communications. That includes programme design and expert delivery, parent registration and payment, live-session access, programme recordings, participant communications, ready-to-share school communications, parent resources, and feedback collection.",
  },
  {
    question: "What do parents pay?",
    answer:
      "Parents at a participating school register directly with PATI for €14.95. The school does not collect that payment. The school fee is separate: €499.95 for the Annual School Partnership, or €199.95 for January School Programme Access where the school does not already hold the annual partnership.",
  },
  {
    question: "Do parents pay separately for each programme?",
    answer:
      "No. The participating-school parent price is €14.95, paid once. At an Annual Partner school, that registration covers both series. A parent who registers in Autumn can attend both programmes live. A parent who joins in January receives the Autumn recordings, the live January Parenting in the Age of AI programme, and its recordings. At a January-only school, the €14.95 registration includes the Autumn recordings plus the live January programme and its recordings.",
  },
  {
    question: "What do teachers and staff receive?",
    answer:
      "Eligible teachers and staff receive free access and register directly. At an Annual Partner school, eligible staff receive both programmes, including the relevant recordings. At a January-only school, eligible staff receive the January programme and its recordings only. They do not receive the Autumn recording library.",
  },
  {
    question: "What is included in the Annual School Partnership?",
    answer:
      "The Annual School Partnership is €499.95. It is the school’s full-year relationship with PATI and includes both live programme series, the communications and resources intended for the year, Parents’ Association and Board materials, and feedback across Autumn, January and the end of the year. Eligible staff receive both programmes. Parents register once for €14.95 across both series. The school is already entitled to the January programme.",
  },
  {
    question: "What is included in January School Programme Access?",
    answer:
      "January School Programme Access is €199.95, for a school that does not already hold the Annual School Partnership. It provides the live Parenting in the Age of AI programme, the January communications and registration pack, January-relevant family resources, and the Parents’ Association and Board AI briefing. Eligible staff receive the January programme and its recordings. Individually registered paying parents also receive the Autumn Parenting the Tech-Savvy Child recordings. It does not include retrospective live Autumn participation for the school. Parent registration is €14.95.",
  },
  {
    question: "What if our school already holds the Annual School Partnership?",
    answer:
      "A school holding the Annual School Partnership is already entitled to the January programme and must not purchase January School Programme Access separately.",
  },
  {
    question: "How long are recordings available?",
    answer:
      "Entitled recordings remain available until 30 June of the relevant programme year. For 2026/27, that date is 30 June 2027. This applies to the recordings a participant is entitled to receive. It does not give a January-only staff member the Autumn recording library.",
  },
  {
    question: "Can the Parents’ Association promote the programme?",
    answer:
      "Yes. The partnership includes materials the Parents’ Association can use to brief its members, invite parents, and gather feedback. The association shares those materials. It does not create the programme, collect parent payments, or manage access.",
  },
  {
    question: "What material is available for the Board of Management?",
    answer:
      "The Board briefing supports discussion. It covers the partnership and programme, a PATI research summary, parent engagement, discussion questions, anonymised feedback themes, an end-of-year summary, and possible priorities for the following academic year. It is not legal, regulatory, or formal policy advice.",
  },
  {
    question: "How can our school contribute feedback?",
    answer:
      "Participating schools, staff and Parents’ Associations can contribute feedback, identify emerging concerns, and suggest priorities for future programmes and family resources. That can include feedback after a programme, coordinator and Parents’ Association feedback, topic suggestions, and participation in an annual syllabus review. PATI can share anonymised summary findings and early visibility of upcoming themes. Not every suggestion will be adopted.",
  },
  {
    question: "Is PATI delivering programmes directly to children?",
    answer:
      "No. PATI primarily educates parents and adult participants. It does not directly deliver this programme to children.",
  },
]

export function SchoolsFaq() {
  return (
    <section aria-labelledby="school-faq" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <h2
            id="school-faq"
            className="text-center font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Questions schools ask
          </h2>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`school-faq-${index}`}
                className="rounded-xl border border-border/60 bg-card px-5 sm:px-6"
              >
                <AccordionTrigger className="py-5 text-left text-[15px] font-medium text-foreground hover:no-underline">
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
