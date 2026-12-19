"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What does the €199.95 school payment provide?",
    answer:
      "It registers the school for the Mid-Year School Partnership: the live Parenting in the Age of AI series during Spring 2027, ready-to-share communications, Spring family resources, and eligible staff access at no additional cost. It does not include live Autumn participation. Relevant recordings remain available until 30 June 2027. Schools can pay by card, where card payment is available, or request an invoice. PATI issues the invoice separately, and the partnership is confirmed once payment is complete. A Full Academic Year Partner school does not need this option.",
  },
  {
    question: "What does an existing Full Academic Year Partner school need to do?",
    answer:
      "Nothing further for Spring access. Your Spring series access is included—do not register or pay again. The €499.95 Full Academic Year Partnership includes Parenting the Tech-Savvy Child and Parenting in the Age of AI, with staff access and materials across both. Parents who already registered and paid €14.95 through the school do not register again. PATI provides their Spring access separately. Existing annual partners retain their full partnership benefits.",
  },
  {
    question: "Why do parents register separately for €14.95?",
    answer:
      "Each parent registers with PATI for €14.95 so PATI can manage that parent’s programme access, recordings and communications directly. The school does not collect the parent payment. At either partnership, that parent price is paid once. Parents who register for the Mid-Year School Partnership also receive the Autumn recordings. Parents at a full-year school register once for both series.",
  },
  {
    question: "What access do teachers and staff receive?",
    answer:
      "Eligible teachers and staff register directly at no additional cost. At a Full Academic Year Partner school they receive both the Autumn series and the Spring series, including the relevant recordings. At a Mid-Year School Partnership they receive the Spring series and its recordings only, not the Autumn recording library.",
  },
  {
    question: "What do PATI and the school each manage?",
    answer:
      "PATI provides the programme, parent registration and payment, live access, recordings, participant communications, and the ready-to-share school materials. Your school registers and shares the supplied materials with parents and staff. The school does not find speakers, collect parent payments, or manage session access, and no specialist programme administration or technology expertise is required. The Parents’ Association receives concise programme information and ready-to-share materials. The Board receives a short overview of the programme, its purpose, and how the school is supporting parent education. These materials support discussion. They are not legal, regulatory, or formal policy advice. PATI educates parents and adult participants. It does not deliver this programme directly to children.",
  },
  {
    question: "How long are recordings and partnership access available?",
    answer:
      "Both partnerships apply to Academic Year 2026/27. Entitled recordings and the relevant partnership materials remain available until 30 June 2027. Neither partnership creates an entitlement or obligation for 2027/28.",
  },
]

export function SchoolsFaq() {
  return (
    <section aria-labelledby="school-faq" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <h2
            id="school-faq"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Questions schools ask
          </h2>
          <Accordion type="single" collapsible className="mt-6 space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`school-faq-${index}`}
                className="rounded-xl border border-border/60 bg-card px-5 sm:px-6"
              >
                <AccordionTrigger className="min-h-11 py-4 text-left text-[15px] font-medium text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-[15px] leading-relaxed text-muted-foreground">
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
