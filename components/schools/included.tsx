const categories = [
  {
    title: "Parent programme access",
    note: null,
    prominent: false,
    items: [
      "Autumn series: Parenting the Tech-Savvy Child",
      "Spring series: Parenting in the Age of AI",
      "Live online parent sessions",
      "Programme recordings until 30 June 2027",
      "Participating-school parent registration",
      "Programme summaries and follow-up materials",
    ],
  },
  {
    title: "Ready-to-share communications",
    note: null,
    prominent: false,
    items: [
      "Principal’s introductory parent email",
      "School-app notice",
      "Newsletter copy",
      "Short WhatsApp message",
      "Printable programme notice",
      "Registration instructions",
      "Programme reminders",
      "Recording reminders",
      "Feedback invitation",
      "Spring series communications",
    ],
  },
  {
    title: "Practical family resource library",
    note: "Educational templates and guidance. These are not legal advice, formal school policies, or individually tailored clinical advice.",
    prominent: false,
    items: [
      "Family technology agreement template",
      "Household technology-policy template",
      "Age-and-stage guidance",
      "Device and bedtime routines",
      "New-phone preparation checklist",
      "Gaming guidance",
      "Social-media conversation guide",
      "AI-at-home guidance",
      "Parental-controls orientation",
      "Family discussion questions",
      "Module action summaries",
    ],
  },
  {
    title: "Teacher and staff access",
    note: "Eligible staff register directly. The school does not manage their access.",
    prominent: true,
    items: [
      "Free access for eligible teachers and staff",
      "Staff registration instructions",
      "Staff programme briefing",
      "Concise module summaries",
      "Relevant recordings",
      "Discussion prompts for staff meetings",
      "Guidance supporting consistency between school and parent messages",
    ],
  },
  {
    title: "Parents’ Association toolkit",
    note: null,
    prominent: false,
    items: [
      "PA programme briefing",
      "Short presentation deck",
      "Parent invitation copy",
      "Promotional materials",
      "Discussion questions",
      "Family-needs survey template",
      "Feedback template",
      "Programme-theme summary",
    ],
  },
  {
    title: "Board of Management briefing",
    note: "This material supports discussion. It is not legal, regulatory, or formal policy advice.",
    prominent: false,
    items: [
      "One-page partnership overview",
      "Programme purpose and schedule",
      "PATI research summary",
      "Parent-engagement overview",
      "Discussion questions",
      "Anonymised feedback themes",
      "End-of-year summary",
      "Discussion of later priorities, which would be offered separately",
    ],
  },
] as const

const developmentPoints = [
  "Parent feedback after each programme",
  "School-coordinator feedback",
  "Parents’ Association feedback",
  "Opportunity to propose future topics",
  "Participation in syllabus review",
  "Anonymised summary findings",
  "Early visibility of upcoming programme themes",
]

export function SchoolsIncluded() {
  return (
    <section id="included" aria-labelledby="school-included" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.22em] text-accent">THE SCHOOL PARTNERSHIP</p>
          <h2
            id="school-included"
            className="mt-4 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Everything your school receives
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            One school decision opens a structured programme of education, communications and
            practical support for the wider school community.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              className={
                category.prominent
                  ? "flex min-w-0 flex-col rounded-2xl border border-primary/30 bg-primary/[0.04] p-7"
                  : "flex min-w-0 flex-col rounded-2xl border border-border/60 bg-card p-7"
              }
            >
              {category.prominent ? (
                <p className="text-xs font-medium tracking-[0.18em] text-primary">
                  FREE FOR ELIGIBLE STAFF
                </p>
              ) : null}
              <h3
                className={
                  category.prominent
                    ? "mt-3 font-serif text-2xl font-medium text-foreground"
                    : "font-serif text-2xl font-medium text-foreground"
                }
              >
                {category.title}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {category.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {category.note ? (
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{category.note}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 bg-primary text-primary-foreground sm:mt-16">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-14 lg:px-12">
          <div className="max-w-3xl">
            <h3 className="font-serif text-2xl font-medium sm:text-3xl">
              Help shape what PATI develops next
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/90">
              Participating schools, staff and Parents’ Associations can contribute feedback,
              identify emerging concerns and suggest priorities for future programmes and family
              resources.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {developmentPoints.map((item) => (
              <li key={item} className="flex min-w-0 gap-3 text-[15px] leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-foreground/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-primary-foreground/80">
            Feedback informs PATI’s planning. Not every suggestion will be adopted.
          </p>
        </div>
      </div>
    </section>
  )
}
