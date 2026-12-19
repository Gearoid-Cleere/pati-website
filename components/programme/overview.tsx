import { HouseHeart, SearchCheck, ShieldCheck } from "lucide-react"

const outcomes = [
  {
    icon: SearchCheck,
    title: "Understand",
    text: "Build a clearer understanding of how technology is shaping childhood and family life.",
  },
  {
    icon: ShieldCheck,
    title: "Respond",
    text: "Develop practical approaches to boundaries, devices and difficult online experiences.",
  },
  {
    icon: HouseHeart,
    title: "Strengthen family life",
    text: "Support communication, connection and a healthier relationship with technology at home.",
  },
]

export function ProgrammeOverview() {
  return (
    <section aria-labelledby="tech-savvy-foundations-heading" className="bg-secondary py-8 lg:py-14 xl:py-[4.5rem]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          DIGITAL-FAMILY FOUNDATIONS
        </p>
        <h2
          id="tech-savvy-foundations-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Understand what is happening. Respond with greater confidence.
        </h2>
        <ul className="mt-5 grid gap-4 lg:grid-cols-3 lg:gap-8">
          {outcomes.map((outcome) => (
            <li key={outcome.title} className="flex min-w-0 gap-3">
              <span
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <outcome.icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
                  {outcome.title}
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                  {outcome.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-4xl text-[15px] leading-relaxed text-foreground sm:text-base">
          The programme begins with understanding, moves into practical boundaries and difficult
          online experiences, and concludes by bringing the learning back into everyday family life.
        </p>
      </div>
    </section>
  )
}
