import Link from "next/link"
import { BrainCircuit, Compass, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const actionClass =
  "h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center text-[15px] leading-snug sm:w-auto"

const outcomes = [
  {
    icon: BrainCircuit,
    title: "Clarity about AI",
    text: "Understand where children meet AI and how it is changing childhood, learning and family life.",
  },
  {
    icon: ShieldCheck,
    title: "Confidence for new decisions",
    text: "Think more clearly about AI companions, truth and trust, safety, privacy and appropriate safeguards.",
  },
  {
    icon: Compass,
    title: "A practical way forward",
    text: "Help children build the judgement, resilience and human skills they need for an AI-shaped world.",
  },
]

export function ParentsHero() {
  return (
    <section aria-labelledby="parents-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-12 lg:pb-10 lg:pt-16">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(23rem,0.92fr)] lg:gap-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
              FOR PARENTS
            </p>
            <h1
              id="parents-hero-heading"
              className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Practical support for parenting in the age of AI
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Understand what AI means for childhood, make more confident decisions at home and
              prepare children for a changing world. PATI brings expert guidance into the
              questions families are beginning to face now.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild className={actionClass}>
                <Link href="#access">Choose how to join</Link>
              </Button>
              <Button asChild variant="outline" className={actionClass}>
                <Link href={AI_PROGRAMME_PATH}>Explore the programme</Link>
              </Button>
            </div>
          </div>

          <aside
            aria-labelledby="parents-outcomes-heading"
            className="rounded-2xl border border-primary/15 bg-secondary/60 p-5 sm:p-6"
          >
            <h2
              id="parents-outcomes-heading"
              className="font-serif text-xl font-medium tracking-tight text-foreground sm:text-2xl"
            >
              What parents will gain
            </h2>
            <ul className="mt-5 divide-y divide-primary/10">
              {outcomes.map((outcome) => (
                <li
                  key={outcome.title}
                  className="flex gap-4 py-5 first:pt-0 last:pb-0"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                    aria-hidden="true"
                  >
                    <outcome.icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-medium text-foreground">{outcome.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                      {outcome.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
