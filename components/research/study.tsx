import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ResearchPdfLink } from "@/components/research/pdf-link"
import { RankedCounts } from "@/components/research/ranked-counts"
import {
  parentChallenges,
  parentSupports,
  RESEARCH_HUB_PATH,
  SAMPLE_QUALIFIER,
} from "@/lib/research-report"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const keyFigures = [
  { value: "1,182", label: "Parent and guardian responses" },
  { value: "56", label: "School leadership and policy responses" },
  { value: "807", label: "Identified screen time as a significant challenge" },
  { value: "612", label: "Requested age-based guidance" },
  { value: "608", label: "Supported school-wide approaches" },
] as const

const findings = [
  {
    title: "Parents want practical help, not simply more information.",
    text: "The findings suggest that participating parents are seeking guidance, support and confidence in managing technology within everyday family life, rather than additional awareness material alone.",
  },
  {
    title: "Technology pressures are affecting routines, boundaries and family relationships.",
    text: "Participating respondents indicated that screen time, video platforms, gaming and bedtime device use are creating practical challenges around family routines, conflict and consistency.",
  },
  {
    title: "Parents value school-wide and community-based approaches.",
    text: "608 parent responses identified school-wide approaches as a helpful support. The findings suggest that many families see value in shared expectations and greater consistency with schools.",
  },
  {
    title: "Schools are experiencing many of the same concerns as parents.",
    text: "School leadership responses highlighted smartphones, online safety, social media, student wellbeing and consistency between home and school. The two surveys show overlapping concerns; they are not presented as identical datasets.",
  },
  {
    title: "Wellbeing, confidence and family relationships are central to the issue.",
    text: "Across both surveys, discussion repeatedly extended beyond technology itself to anxiety, sleep, confidence, conflict and family relationships. The report’s central insight is that the challenge is supporting people to live well in an age of technology.",
  },
] as const

const parentConcerns = [
  "Boundaries and routines",
  "Screen time and platforms",
  "Practical implementation",
  "Confidence and reassurance",
  "Age-appropriate guidance",
] as const

const schoolConcerns = [
  "Smartphone and device management",
  "Social media and online safety",
  "Student wellbeing",
  "Policy implementation",
  "Consistency between home and school",
] as const

const recommendations = [
  {
    title: "Parents and families",
    items: [
      "Practical and accessible supports",
      "Age-based guidance",
      "Device and smartphone guidance",
      "Boundary-setting resources",
    ],
  },
  {
    title: "Schools",
    items: [
      "Policy and communication supports",
      "Parent engagement initiatives",
      "Shared school-community approaches",
    ],
  },
  {
    title: "Communities and policy discussion",
    items: [
      "Greater coordination",
      "Evidence-informed guidance",
      "Collective consideration of smartphones and childhood",
    ],
  },
  {
    title: "Research and evaluation",
    items: [
      "Deeper thematic analysis",
      "Programme evaluation",
      "Continued stakeholder engagement",
      "Future resources and publications",
    ],
  },
] as const

const textLink =
  "inline-flex min-h-11 items-center rounded-md text-[15px] font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function ResearchStudy() {
  return (
    <>
      <section className="bg-secondary/30 py-8 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8">
            <div className="min-w-0">
              <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
                RESEARCH & INSIGHTS
              </p>
              <h1 className="mt-3 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:mt-4 sm:text-4xl lg:text-5xl">
                Parenting, Technology and Childhood in Ireland
              </h1>
              <p className="mt-3 font-serif text-xl leading-tight text-foreground sm:text-2xl">
                Gap Analysis and Research Study
              </p>
              <p className="mt-3 text-sm font-medium tracking-wide text-muted-foreground">
                Interim Findings and Emerging Recommendations · November 2026
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Drawing on 1,182 parent and guardian responses and 56 school leadership and policy
                responses, this study examines the practical challenges families and school
                communities face around technology, smartphones, online platforms and digital
                family life.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground">
                The findings point to a strong demand for practical, age-based guidance, clearer
                alignment between families and schools, and achievable support that helps parents
                translate awareness into action.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                <ResearchPdfLink className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring">
                  Read the full report
                </ResearchPdfLink>
                <a
                  href="#findings"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-background px-5 text-[15px] font-medium text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Explore the findings
                </a>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">PDF · 235 KB</p>
            </div>
            <aside
              aria-labelledby="study-report-details-heading"
              className="hidden min-w-0 flex-col justify-center rounded-2xl bg-primary px-6 py-6 text-primary-foreground md:flex lg:px-8 lg:py-8"
            >
              <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground/80 sm:tracking-[0.18em]">
                INTERIM REPORT
              </p>
              <h2
                id="study-report-details-heading"
                className="mt-3 font-serif text-2xl font-normal leading-tight lg:text-3xl"
              >
                Report details
              </h2>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-sm text-primary-foreground/80">Parent and guardian responses</dt>
                  <dd className="mt-1 font-serif text-3xl">1,182</dd>
                </div>
                <div>
                  <dt className="text-sm text-primary-foreground/80">
                    School leadership and policy responses
                  </dt>
                  <dd className="mt-1 font-serif text-3xl">56</dd>
                </div>
                <div>
                  <dt className="text-sm text-primary-foreground/80">Complete source report</dt>
                  <dd className="mt-1 text-base">PDF · 235 KB</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section aria-labelledby="central-insight-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            CENTRAL RESEARCH INSIGHT
          </p>
          <h2 id="central-insight-heading" className="sr-only">
            Central research insight
          </h2>
          <blockquote className="mt-4 max-w-4xl border-l-4 border-primary pl-5 lg:pl-8">
            <p className="text-balance font-serif text-xl leading-snug text-foreground sm:text-2xl lg:text-3xl">
              “The challenge identified by respondents is not technology itself. Rather, it is
              supporting children, families and school communities to live well in an age of
              technology.”
            </p>
            <footer className="mt-4 text-sm text-muted-foreground">
              From the PATI interim findings report, November 2026
            </footer>
          </blockquote>
        </div>
      </section>

      <section aria-labelledby="key-figures-heading" className="bg-primary py-8 text-primary-foreground lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2 id="key-figures-heading" className="font-serif text-3xl font-normal leading-tight">
            Key figures
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-4 lg:mt-8 lg:grid-cols-5 lg:gap-6">
            {keyFigures.map((item) => (
              <div key={item.label} className="border-t border-primary-foreground/20 pt-3 lg:pt-4">
                <dt className="text-sm leading-snug text-primary-foreground/80">{item.label}</dt>
                <dd className="mt-2 font-serif text-3xl tabular-nums lg:text-4xl">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-primary-foreground/85 lg:mt-8">
            {SAMPLE_QUALIFIER}
          </p>
        </div>
      </section>

      <section aria-labelledby="challenges-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          <div>
            <h2
              id="challenges-heading"
              className="font-serif text-3xl font-normal leading-tight text-foreground"
            >
              Challenges identified
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4">
              Parent and guardian responses identifying the technology-related challenges they
              found most difficult to manage.
            </p>
            <div className="mt-6 lg:mt-8">
              <RankedCounts
                items={parentChallenges}
                labelledBy="challenges-heading"
                caption="Respondents could select more than one option. These counts do not total 1,182 and should not be read as percentages of all parent responses."
              />
            </div>
          </div>
          <div>
            <h2
              id="supports-heading"
              className="font-serif text-3xl font-normal leading-tight text-foreground"
            >
              Supports requested
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4">
              Parent and guardian responses identifying the supports that would help most with
              boundaries and technology management.
            </p>
            <div className="mt-6 lg:mt-8">
              <RankedCounts
                items={parentSupports}
                labelledBy="supports-heading"
                caption="Respondents could select more than one option. These counts are a separate question from the challenges identified above."
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="findings"
        aria-labelledby="findings-heading"
        className="scroll-mt-24 bg-secondary/30 py-8 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2
            id="findings-heading"
            className="font-serif text-3xl font-normal leading-tight text-foreground"
          >
            Principal findings
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground lg:mt-4">
            These findings distil the published interim report. They describe what participating
            respondents indicated and should be read with the methodology and limitations below.
          </p>
          <ol className="mt-6 grid gap-3 lg:mt-8 lg:grid-cols-2 lg:gap-4">
            {findings.map((finding, index) => (
              <li
                key={finding.title}
                className={`rounded-xl border border-border bg-card p-4 lg:p-6 ${
                  index === findings.length - 1 ? "lg:col-span-2" : ""
                }`}
              >
                <p className="text-sm font-medium tracking-[0.14em] text-primary">
                  Finding {index + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl leading-tight text-foreground">
                  {finding.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:mt-3 lg:text-base">
                  {finding.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="alignment-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h2
              id="alignment-heading"
              className="font-serif text-3xl font-normal leading-tight text-foreground"
            >
              Parents and schools
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4">
              The parent and school surveys were separate instruments. They show overlapping
              concerns and a shared interest in alignment between home and school, rather than
              identical findings.
            </p>
          </div>
          <div className="mt-6 grid gap-3 lg:mt-8 lg:grid-cols-2 lg:gap-4">
            <div className="rounded-xl border border-border bg-card p-5 lg:p-6">
              <h3 className="font-serif text-2xl text-foreground">Parents and families</h3>
              <ul className="mt-4 space-y-2 text-base text-muted-foreground">
                {parentConcerns.map((item) => (
                  <li key={item} className="border-t border-border pt-2 first:border-t-0 first:pt-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 lg:p-6">
              <h3 className="font-serif text-2xl text-foreground">Schools</h3>
              <ul className="mt-4 space-y-2 text-base text-muted-foreground">
                {schoolConcerns.map((item) => (
                  <li key={item} className="border-t border-border pt-2 first:border-t-0 first:pt-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="methodology-heading" className="bg-secondary/30 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2
            id="methodology-heading"
            className="font-serif text-3xl font-normal leading-tight text-foreground"
          >
            Methodology and limitations
          </h2>
          <div className="mt-5 max-w-4xl space-y-4 text-base leading-relaxed text-foreground">
            <p>
              The study used two anonymous survey instruments: a parent and guardian survey,
              which received 1,182 responses, and a school leadership and policy survey, which
              received 56 responses.
            </p>
            <p>
              Participation took place across multiple school communities in Ireland. The surveys
              used a self-selecting sample. The findings should therefore be read as indicative of
              the experiences of participating respondents, rather than as statistically
              representative of all parents or schools in Ireland.
            </p>
            <p>
              Where respondents could select more than one option, totals may exceed the number
              of participants. The study does not claim a random sample, population weighting,
              causal findings or national prevalence.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="action-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2
            id="action-heading"
            className="font-serif text-3xl font-normal leading-tight text-foreground"
          >
            Research into practical action
          </h2>
          <div className="mt-5 max-w-4xl space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Alongside the research study, 25 DEIS schools, principally in Sligo and Mayo, were
              included in PATI’s parenting and technology education initiative during Autumn 2026.
            </p>
            <p>
              This practical intervention and programme engagement accompanied the research. It
              created an opportunity to deliver parent education supports and to inform future
              programme development. Future evaluation of that initiative remains part of the
              next phase. The report does not claim that the intervention proved effectiveness or
              caused particular outcomes.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="recommendations-heading" className="bg-secondary/20 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              EMERGING RECOMMENDATIONS
            </p>
            <h2
              id="recommendations-heading"
              className="mt-3 font-serif text-3xl font-normal leading-tight text-foreground"
            >
              Recommendations and next phase
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4">
              These are emerging recommendations and next-phase considerations from the interim
              report. They are not presented as implemented commitments.
            </p>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:mt-8 lg:gap-4">
            {recommendations.map((group) => (
              <div key={group.title} className="rounded-xl border border-border bg-card p-4 lg:p-6">
                <h3 className="font-serif text-xl text-foreground">{group.title}</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground lg:mt-4 lg:text-base">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="study-close-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="rounded-2xl border border-border bg-card p-5 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-8">
            <div className="max-w-2xl">
              <h2
                id="study-close-heading"
                className="font-serif text-3xl font-normal leading-tight text-foreground"
              >
                Read the complete source report
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                The web summary is an accessible reading of the interim findings. The PDF remains
                the complete source report.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 lg:mt-0 lg:shrink-0">
              <ResearchPdfLink className="bg-primary text-primary-foreground hover:bg-primary/90">
                Read the full interim report
              </ResearchPdfLink>
              <Link
                href={AI_PROGRAMME_PATH}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-5 text-[15px] font-medium text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Explore Parenting in the Age of AI
              </Link>
              <Link href={RESEARCH_HUB_PATH} className={`${textLink} justify-center text-primary`}>
                Back to Research & Insights
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
