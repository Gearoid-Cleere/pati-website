import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpenText, Handshake, Lightbulb, School } from "lucide-react"
import { GARRY_CLEERE, RICHARD_HOGAN } from "@/lib/institute-people"

const portraitClass =
  "aspect-[4/5] w-full rounded-xl object-cover"

const textLink =
  "inline-flex min-h-11 items-center rounded-md text-[15px] font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

const founders = [
  {
    ...RICHARD_HOGAN,
    paragraphs: [
      "Dr Richard Hogan is a family psychotherapist whose work focuses on adolescent wellbeing, family dynamics and the realities facing parents as childhood changes in a digital world.",
      "His clinical experience with parents and young people informs PATI’s programme content and expert delivery, keeping guidance practical, credible and grounded in family life.",
      "Through ongoing engagement with parents and schools, he helps the Institute interpret the challenges families face and translate that understanding into usable support.",
    ],
  },
  {
    ...GARRY_CLEERE,
    paragraphs: [
      "Garry studied computer science at Trinity College Dublin and holds a Bachelor of Science. That technical foundation informs his work across learning design, programme architecture and the digital systems through which PATI supports parents, schools and organisations.",
      "At PATI he leads programme development and delivery, helping translate complex technology issues and research into structured, accessible education for parents. He works with schools, organisations and partners to make that guidance practical and capable of being used at scale.",
      "He also supports institutional development, partnerships and research activity as PATI grows its work with families, schools and organisations.",
    ],
  },
] as const

const perspectives = [
  {
    title: "Family and clinical perspective",
    items: [
      "Family relationships and adolescent wellbeing",
      "Practical parenting guidance",
      "Programme content and expert delivery",
      "Interpreting challenges facing families",
    ],
  },
  {
    title: "Technology, learning design and programme systems",
    items: [
      "Computer science, learning design and programme architecture",
      "Translating technology and research into accessible education",
      "Delivery systems, digital access and programme operations",
      "Institutional development, partnerships and sustainable growth",
    ],
  },
] as const

const outcomes = [
  {
    title: "Expert-led parent education",
    text: "Leadership keeps PATI’s programmes grounded in family psychotherapy, education and practical guidance that parents can use at home.",
    icon: Lightbulb,
  },
  {
    title: "Practical programme design",
    text: "Programmes are developed to be clear, accessible and usable by families, rather than remaining as general awareness material.",
    icon: BookOpenText,
  },
  {
    title: "Research connected to family and school experience",
    text: "PATI’s research begins with participating parents and school communities, and is intended to inform practical support.",
    icon: School,
  },
  {
    title: "Partnerships with schools and organisations",
    text: "Leadership supports work with the schools and organisations that form part of everyday family life.",
    icon: Handshake,
  },
] as const

export function LeadershipPageContent() {
  return (
    <>
      <section aria-labelledby="leadership-hero-heading" className="bg-secondary/30 py-6 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              LEADERSHIP
            </p>
            <h1
              id="leadership-hero-heading"
              className="mt-3 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:mt-4 sm:text-4xl lg:text-5xl"
            >
              Leadership grounded in family life, education and practical delivery
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              PATI brings together family psychotherapy, computer science, learning design and
              practical programme development to create support for parents, schools and
              organisations navigating technology and changing childhood.
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground">
              The Institute was founded by Dr Richard Hogan and Garry Cleere, combining an
              understanding of family life with technology, learning design and educational
              delivery.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <Link
                href="#co-founders"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-[15px] font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Meet the co-founders
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-background px-5 text-[15px] font-medium text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                About the Institute
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="co-founders"
        aria-labelledby="co-founders-heading"
        className="scroll-mt-24 bg-background py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              CO-FOUNDERS
            </p>
            <h2
              id="co-founders-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              Two complementary perspectives on the same challenge
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              PATI is led by its two co-founders. Each profile carries equal weight.
            </p>
          </div>

          <div className="mt-6 grid items-start gap-5 md:mt-8 md:gap-6 lg:grid-cols-2 lg:gap-8">
            {founders.map((person) => (
              <article
                key={person.name}
                className="grid items-start gap-4 rounded-xl border border-border bg-card p-4 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-6 lg:grid-cols-[8.125rem_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[10.5rem_minmax(0,1fr)] xl:gap-8 xl:p-5"
              >
                <div className="w-36 md:w-full">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    width={person.imageWidth}
                    height={person.imageHeight}
                    className={`${portraitClass} ${person.objectPosition}`}
                    sizes="(max-width: 767px) 144px, (max-width: 1023px) 136px, (max-width: 1279px) 130px, 168px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium tracking-[0.14em] text-primary">
                    CO-FOUNDER
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-foreground">{person.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {person.title}
                  </p>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-relaxed">
                    {person.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="leadership-model-heading"
        className="bg-secondary/20 py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              HOW THEY WORK TOGETHER
            </p>
            <h2
              id="leadership-model-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              Complementary leadership, shared responsibility
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Richard and Garry bring complementary expertise to PATI’s work with families and
              technology. Both co-founders help shape the Institute’s direction, programmes and
              research.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:gap-6">
            {perspectives.map((perspective) => (
              <article
                key={perspective.title}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:p-6"
              >
                <h3 className="font-serif text-2xl text-foreground">{perspective.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {perspective.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="leadership-work-heading"
        className="bg-background py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              FROM LEADERSHIP TO PRACTICE
            </p>
            <h2
              id="leadership-work-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              How leadership shapes PATI’s work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              The co-founders’ combined expertise is intended to keep PATI’s work practical,
              credible and connected to the families, schools and organisations it serves.
            </p>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:gap-4">
            {outcomes.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:p-6"
              >
                <item.icon className="h-5 w-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-serif text-xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="leadership-advisory-heading"
        className="bg-secondary/20 py-6 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              ADVISORY PERSPECTIVE
            </p>
            <h2
              id="leadership-advisory-heading"
              className="mt-3 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
            >
              Developing wider expertise as the Institute grows
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              PATI is developing an International Advisory Council to add multidisciplinary
              perspective as the Institute grows. The Council is being established progressively
              and is not presented as fully constituted. Responsibility for PATI’s decisions
              remains with the Institute.
            </p>
            <Link href="/advisory-council" className={`${textLink} mt-4 text-primary`}>
              Explore the Advisory Council
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="leadership-close-heading" className="bg-background py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h2
              id="leadership-close-heading"
              className="font-serif text-3xl font-normal leading-tight text-foreground"
            >
              Continue with the Institute
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Leadership sits within PATI’s wider institutional work: the Institute’s purpose,
              its published research, and a direct route for questions.
            </p>
            <ul className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <li>
                <Link href="/about" className={`${textLink} text-primary`}>
                  About the Institute
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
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
