import Link from "next/link"
import { ArrowRight, Building2, HouseHeart, School } from "lucide-react"
import { ResearchPdfLink } from "@/components/research/pdf-link"
import { RESEARCH_STUDY_PATH, SAMPLE_QUALIFIER } from "@/lib/research-report"

const evidence = [
  { value: "1,182", label: "Parent and guardian responses" },
  { value: "56", label: "School leadership and policy responses" },
  { value: "807", label: "Identified screen time as a significant challenge" },
  { value: "612", label: "Requested age-based guidance" },
  { value: "608", label: "Supported school-wide approaches" },
  { value: "25", label: "DEIS schools in the Autumn 2026 practical initiative" },
] as const

const themes = [
  {
    title: "Parents want practical help, not simply more information",
    text: "Participating parents indicated a strong demand for guidance they can use at home. The findings suggest that awareness of technology issues is already relatively high, while confidence in everyday implementation remains a central need.",
  },
  {
    title: "Technology challenges are affecting everyday routines and family relationships",
    text: "Screen time, video platforms, gaming and bedtime device use were among the most frequently identified challenges. The findings suggest these pressures are showing up in routines, boundaries and family relationships, not only in isolated online-safety concerns.",
  },
  {
    title: "Families value age-based guidance and school-wide approaches",
    text: "Age-based guidance and school-wide approaches were the most requested parent supports. Many respondents indicated that they do not wish to navigate these challenges alone, and that greater consistency between families and schools would help.",
  },
  {
    title: "Wellbeing is increasingly central to technology discussions",
    text: "Across both surveys, the discussion repeatedly extended beyond technology itself to anxiety, sleep, confidence, conflict and family relationships. Schools and parents are seeking stronger alignment around these shared concerns.",
  },
] as const

const practiceSteps = [
  {
    step: "01",
    title: "Evidence from parents and schools",
    text: "PATI gathers experiences from participating families and school communities to understand practical gaps.",
  },
  {
    step: "02",
    title: "Programme and resource design",
    text: "Those findings inform practical programmes and resources focused on achievable family and school action.",
  },
  {
    step: "03",
    title: "Delivery through communities",
    text: "Support is delivered with parents, schools and organisations, rather than remaining as research alone.",
  },
  {
    step: "04",
    title: "Continuing evaluation and learning",
    text: "Further analysis and programme evaluation remain part of the next phase. This work has not yet established a completed longitudinal evaluation or proven programme impact.",
  },
] as const

const pathways = [
  {
    title: "Parents",
    text: "Practical guidance for family life, boundaries and confidence in a changing digital world.",
    href: "/parents",
    link: "Support for parents",
    icon: HouseHeart,
  },
  {
    title: "Schools",
    text: "A shared approach that helps school communities support parents and students.",
    href: "/schools",
    link: "Support for schools",
    icon: School,
  },
  {
    title: "Organisations",
    text: "Expert-led parent education as a practical workplace wellbeing benefit.",
    href: "/organisations",
    link: "Support for organisations",
    icon: Building2,
  },
] as const

const textLink =
  "inline-flex min-h-11 items-center rounded-md text-[15px] font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function ResearchHub() {
  return (
    <>
      <section className="bg-secondary/30 py-8 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-stretch gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
            <div className="min-w-0">
              <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
                RESEARCH & INSIGHTS
              </p>
              <h1 className="mt-3 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:mt-4 sm:text-4xl lg:text-5xl">
                Understanding childhood in a changing digital world
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                PATI develops research and practical insights to help parents, schools and
                organisations respond to the realities of technology, AI and modern family life.
              </p>
              <p className="mt-3 text-base leading-relaxed text-foreground">
                Our work begins with the experiences of families and school communities—and
                focuses on turning evidence into practical, achievable support.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                <Link
                  href={RESEARCH_STUDY_PATH}
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-[15px] font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Explore the 2026 study
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
                <ResearchPdfLink className="border border-border bg-background text-foreground hover:bg-secondary">
                  Read the interim report
                </ResearchPdfLink>
              </div>
            </div>
            <aside
              aria-labelledby="hub-current-study-heading"
              className="hidden min-w-0 flex-col justify-center rounded-2xl bg-primary px-6 py-6 text-primary-foreground md:flex lg:px-8 lg:py-8"
            >
              <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground/80 sm:tracking-[0.18em]">
                CURRENT PRINCIPAL PUBLICATION
              </p>
              <h2
                id="hub-current-study-heading"
                className="mt-3 text-balance font-serif text-2xl font-normal leading-tight lg:text-3xl"
              >
                Parenting, Technology and Childhood in Ireland
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
                Gap Analysis and Research Study. Interim Findings and Emerging Recommendations ·
                November 2026.
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4">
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
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-study-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            CURRENT PRINCIPAL PUBLICATION
          </p>
          <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-sm lg:mt-5 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:items-start lg:gap-8">
              <div>
                <p className="text-sm font-medium tracking-wide text-muted-foreground">
                  Gap Analysis and Research Study
                </p>
                <h2
                  id="featured-study-heading"
                  className="mt-2 text-balance font-serif text-2xl font-normal leading-tight text-foreground sm:text-3xl lg:text-4xl"
                >
                  Parenting, Technology and Childhood in Ireland
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Interim Findings and Emerging Recommendations · November 2026
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  This study explores the practical challenges families and school communities
                  face around technology, smartphones, online platforms, family life and school
                  communities. It draws on participating parent and school leadership responses
                  and focuses on supports that can be applied in everyday life.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row">
                  <Link
                    href={RESEARCH_STUDY_PATH}
                    className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-[15px] font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Read the study findings
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                  <ResearchPdfLink className="border border-border text-foreground hover:bg-secondary">
                    Read the interim report
                  </ResearchPdfLink>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-4 rounded-xl bg-secondary/50 p-4 lg:grid-cols-1 lg:p-5">
                <div>
                  <dt className="text-sm text-muted-foreground">Parent and guardian responses</dt>
                  <dd className="mt-1 font-serif text-3xl text-primary">1,182</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">
                    School leadership and policy responses
                  </dt>
                  <dd className="mt-1 font-serif text-3xl text-primary">56</dd>
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <dt className="text-sm text-muted-foreground">Publication status</dt>
                  <dd className="mt-1 text-base font-medium text-foreground">
                    Interim findings, November 2026
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="evidence-glance-heading" className="bg-primary py-8 text-primary-foreground lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <h2 id="evidence-glance-heading" className="font-serif text-3xl font-normal leading-tight">
            Evidence at a glance
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-4 lg:mt-8 lg:grid-cols-3 lg:gap-6">
            {evidence.map((item) => (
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

      <section aria-labelledby="research-showing-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              FROM THE 2026 STUDY
            </p>
            <h2
              id="research-showing-heading"
              className="mt-3 font-serif text-3xl font-normal leading-tight text-foreground"
            >
              What the research is showing
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4">
              These themes are drawn from the published interim findings. They describe the
              experiences of participating respondents and are not presented as completed
              thematic studies.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:mt-8 lg:gap-4">
            {themes.map((theme) => (
              <li key={theme.title} className="rounded-xl border border-border bg-card p-4 lg:p-6">
                <h3 className="font-serif text-xl leading-tight text-foreground">{theme.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:mt-3 lg:text-base">
                  {theme.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="practice-model-heading" className="bg-secondary/30 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              RESEARCH TO PRACTICE
            </p>
            <h2
              id="practice-model-heading"
              className="mt-3 font-serif text-3xl font-normal leading-tight text-foreground"
            >
              From evidence to practical support
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4">
              PATI’s research is intended to inform practical support for families and school
              communities. Evaluation of that work continues as part of the next phase.
            </p>
          </div>
          <ol className="mt-6 grid gap-3 lg:mt-8 lg:grid-cols-4 lg:gap-4">
            {practiceSteps.map((item, index) => (
              <li key={item.step} className="relative rounded-xl border border-border bg-card p-4 lg:p-5">
                {index < practiceSteps.length - 1 ? (
                  <span
                    className="absolute top-8 -right-3 hidden h-px w-6 bg-border lg:block"
                    aria-hidden="true"
                  />
                ) : null}
                <p className="text-sm font-medium tracking-[0.14em] text-primary">{item.step}</p>
                <h3 className="mt-2 font-serif text-xl leading-tight text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:mt-3">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="publications-heading" className="bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              REPORTS AND PUBLICATIONS
            </p>
            <h2
              id="publications-heading"
              className="mt-3 font-serif text-3xl font-normal leading-tight text-foreground"
            >
              Currently available publication
            </h2>
          </div>
          <div className="mt-6 rounded-xl border border-border bg-card p-5 lg:mt-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-primary">Interim report · November 2026</p>
              <h3 className="mt-2 font-serif text-2xl leading-tight text-foreground">
                Parenting, Technology and Childhood in Ireland
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Gap Analysis and Research Study. Interim Findings and Emerging Recommendations.
                The complete source report remains available as a PDF.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Further thematic analysis, practical resources, programme evaluation and future
                publications form part of PATI’s continuing work.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 lg:mt-0 lg:shrink-0">
              <Link
                href={RESEARCH_STUDY_PATH}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-[15px] font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Open the study page
              </Link>
              <ResearchPdfLink className="border border-border text-foreground hover:bg-secondary">
                Download the PDF
              </ResearchPdfLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="research-pathways-heading" className="bg-secondary/20 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h2
              id="research-pathways-heading"
              className="font-serif text-3xl font-normal leading-tight text-foreground"
            >
              From evidence to support for families
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4">
              The research is intended to inform practical work with parents, schools and
              organisations.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 lg:mt-8 lg:grid-cols-3 lg:gap-4">
            {pathways.map((item) => (
              <li key={item.href} className="rounded-xl border border-border bg-card p-4 lg:p-5">
                <item.icon className="h-5 w-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-serif text-xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <Link href={item.href} className={`${textLink} mt-2 text-primary`}>
                  {item.link}
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
