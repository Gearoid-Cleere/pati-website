import Link from "next/link"
import { ArrowRight } from "lucide-react"

const textLink =
  "inline-flex min-h-11 items-center rounded-md text-[15px] font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

const contributions = [
  {
    title: "Emerging challenges",
    text: "The Council is intended to offer perspective on technology, AI, childhood, family life, schools and organisations.",
  },
  {
    title: "Programme and learning quality",
    text: "Advisory input will help PATI consider relevance, clarity, accessibility and practical value.",
  },
  {
    title: "Research and evidence",
    text: "The Council is being developed to provide perspective on research priorities, interpretation and responsible public insight.",
  },
  {
    title: "Ethics and real-world application",
    text: "Intended advice will help PATI consider wellbeing, safeguarding, inclusion, unintended consequences and practical implementation.",
  },
] as const

const expertiseGroups = [
  {
    title: "Children and families",
    items: [
      "Family psychology and psychotherapy",
      "Child and adolescent development",
      "Parent and community experience",
    ],
  },
  {
    title: "Education and research",
    items: [
      "Education leadership",
      "Academic research",
      "Learning and programme design",
    ],
  },
  {
    title: "Technology and society",
    items: [
      "Digital wellbeing and online safety",
      "AI, technology, ethics and society",
    ],
  },
  {
    title: "Organisations and public life",
    items: [
      "Workplace and organisational wellbeing",
      "Community and policy perspectives",
    ],
  },
] as const

export function AdvisoryCouncilPageContent() {
  return (
    <>
      <section
        aria-labelledby="advisory-hero-heading"
        className="bg-secondary/30 py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              INTERNATIONAL ADVISORY COUNCIL
            </p>
            <h1
              id="advisory-hero-heading"
              className="mt-3 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:mt-4 sm:text-4xl lg:text-5xl"
            >
              Bringing multidisciplinary perspective to PATI’s work
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              PATI is developing an International Advisory Council to bring wider expertise and
              informed perspective to its programmes, research and practical support for families,
              schools and organisations.
            </p>
            <p className="mt-4 inline-flex max-w-full rounded-md border border-border bg-background px-3 py-2 text-sm leading-relaxed text-foreground">
              Council in development · Multidisciplinary membership being assembled
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <Link
                href="#purpose"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-[15px] font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Explore the Council’s intended role
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/leadership"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-background px-5 text-[15px] font-medium text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Meet PATI’s leadership
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="purpose"
        aria-labelledby="advisory-status-heading"
        className="scroll-mt-24 bg-background py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
            <div>
              <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
                CURRENT STATUS
              </p>
              <h2
                id="advisory-status-heading"
                className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
              >
                A Council in development, with a clearly advisory purpose
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  The International Advisory Council is being developed to provide perspective,
                  constructive challenge and multidisciplinary insight as PATI expands its programmes,
                  research and partnerships.
                </p>
                <p>
                  Its intended role is advisory. PATI’s leadership retains responsibility for the
                  Institute’s strategy, programmes, research, operations and decisions.
                </p>
              </div>
            </div>
            <aside className="rounded-2xl border border-border bg-secondary/30 p-5 lg:p-6">
              <h3 className="font-serif text-xl text-foreground">What this status means</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <li>The Council is being developed and progressively assembled.</li>
                <li>Member profiles will be published as the wider Council is established.</li>
                <li>PATI remains responsible for its programmes, research, operations and decisions.</li>
                <li>
                  Advisory input is intended to inform PATI’s work. It does not replace
                  professional, organisational or legal accountability.
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="advisory-contribution-heading"
        className="bg-secondary/20 py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              INTENDED CONTRIBUTION
            </p>
            <h2
              id="advisory-contribution-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              What the Council is being developed to contribute
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              These areas describe intended advisory contribution. They do not give the Council
              approval rights, oversight powers or decision-making authority.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:gap-6">
            {contributions.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:p-6"
              >
                <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="advisory-expertise-heading"
        className="bg-background py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              EXPERTISE SOUGHT
            </p>
            <h2
              id="advisory-expertise-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              Multidisciplinary expertise sought
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              The Council is being developed to bring together perspectives across the following
              areas. These groupings describe intended breadth. They do not mean that every area
              already has an appointed member.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:gap-6">
            {expertiseGroups.map((group) => (
              <li
                key={group.title}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:p-6"
              >
                <h3 className="font-serif text-xl text-foreground">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="advisory-accountability-heading"
        className="bg-secondary/20 py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              LEADERSHIP AND ACCOUNTABILITY
            </p>
            <h2
              id="advisory-accountability-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              Advisory perspective, with responsibility remaining at PATI
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                The Council will be advisory. PATI’s leadership retains responsibility for the
                Institute’s strategy, programmes, research and operations.
              </p>
              <p>
                Advice from the Council is intended to inform PATI’s work rather than replace
                decision-making by the Institute. The Council is not a governing board, and this
                page does not claim fiduciary, regulatory or formal oversight authority for the
                Council.
              </p>
              <p>
                Advisory input is intended to add perspective. It does not replace PATI’s
                professional, organisational or legal accountability.
              </p>
            </div>
            <Link href="/leadership" className={`${textLink} mt-4 text-primary`}>
              Meet PATI leadership
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="advisory-development-heading"
        className="bg-background py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              COUNCIL DEVELOPMENT
            </p>
            <h2
              id="advisory-development-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              Building the Council carefully
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                PATI intends to introduce the Council’s membership once a broader multidisciplinary
                group is in place. Membership will be developed progressively to bring together
                relevant expertise, lived perspective and international insight while maintaining a
                clear connection to the practical needs of parents, schools and organisations.
              </p>
              <p>
                Member profiles will be published on this page as the wider Council is established.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="advisory-close-heading" className="bg-secondary/20 py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h2
              id="advisory-close-heading"
              className="font-serif text-3xl font-normal leading-tight text-foreground"
            >
              Supporting responsible growth
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              As PATI’s work develops, the International Advisory Council will broaden the range of
              experience and perspective informing its programmes, research and partnerships.
            </p>
            <ul className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <li>
                <Link href="/research" className={`${textLink} text-primary`}>
                  Explore PATI’s research
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`${textLink} text-primary`}>
                  Contact PATI
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}