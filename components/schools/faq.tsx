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
      "Parents at a participating school register directly with PATI for €14.95. The school does not collect that payment. The Full Academic Year Partnership is €499.95. The Mid-Year School Partnership is €249.95 for a school joining for the Spring series, and that registration route is being prepared. A Full Academic Year Partner school does not purchase the mid-year partnership.",
  },
  {
    question: "Do parents pay separately for each programme?",
    answer:
      "No. The participating-school parent price is €14.95, paid once. At a Full Academic Year Partner school, that registration covers the Autumn series and the Spring series. A parent who registers for the Autumn series can attend both series live. A parent who joins for the Spring series receives the Autumn recordings, the live Spring series, and its recordings. At a Mid-Year School Partnership, the €14.95 registration includes the Autumn recordings together with the live Spring series and its recordings.",
  },
  {
    question: "What do teachers and staff receive?",
    answer:
      "Eligible teachers and staff receive free access and register directly. At a Full Academic Year Partner school, eligible staff receive both the Autumn series and the Spring series, including the relevant recordings. At a Mid-Year School Partnership, eligible staff receive the Spring series and its recordings only. They do not receive the Autumn recording library.",
  },
  {
    question: "What is included in the Full Academic Year Partnership?",
    answer:
      "The Full Academic Year Partnership is €499.95, for schools joining at the beginning of Academic Year 2026/27. It includes the Autumn series, Parenting the Tech-Savvy Child, and the Spring series, Parenting in the Age of AI, together with both promotion cycles, the family resource library, Parents’ Association and Board materials, and feedback across both series. Eligible staff receive both series. Parents register once for €14.95. Spring series access is included. The partnership ends on 30 June 2027 and does not create an entitlement or obligation for 2027/28.",
  },
  {
    question: "What is included in the Mid-Year School Partnership?",
    answer:
      "The Mid-Year School Partnership is €249.95, for a school joining during the second half of Academic Year 2026/27 that is not already a Full Academic Year Partner. It includes the live Spring series, Parenting in the Age of AI, the Spring communications pack, Spring-relevant family resources, and Parents’ Association and Board AI briefing materials. Eligible staff receive the Spring series and its recordings. Parents register for €14.95 and receive the Autumn recordings together with the live Spring series and its recordings. The school does not receive live Autumn series participation. The partnership ends on 30 June 2027. The €249.95 registration route is being prepared.",
  },
  {
    question: "What if our school is already a Full Academic Year Partner?",
    answer:
      "Already a Full Academic Year Partner school? Your Spring series access is included—do not purchase the Mid-Year School Partnership.",
  },
  {
    question: "How long are recordings available?",
    answer:
      "Both partnerships apply to Academic Year 2026/27. Entitled recordings remain available until 30 June 2027. This does not give a mid-year staff member the Autumn recording library. Neither partnership creates an entitlement or obligation for 2027/28.",
  },
  {
    question: "Can the Parents’ Association promote the programme?",
    answer:
      "Yes. The partnership includes materials the Parents’ Association can use to brief its members, invite parents, and gather feedback. The association shares those materials. It does not create the programme, collect parent payments, or manage access.",
  },
  {
    question: "What material is available for the Board of Management?",
    answer:
      "The Board briefing supports discussion during Academic Year 2026/27. It covers the partnership and programme, a PATI research summary, parent engagement, discussion questions, anonymised feedback themes, and an end-of-year summary. Later priorities would be offered separately. The briefing is not legal, regulatory, or formal policy advice, and it does not extend the partnership into 2027/28.",
  },
  {
    question: "How can our school contribute feedback?",
    answer:
      "Participating schools, staff and Parents’ Associations can contribute feedback, identify emerging concerns, and suggest priorities for future programmes and family resources. That can include feedback after a programme, coordinator and Parents’ Association feedback, topic suggestions, and participation in syllabus review. PATI can share anonymised summary findings and early visibility of upcoming themes. Not every suggestion will be adopted, and feedback does not extend either partnership beyond 30 June 2027.",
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
