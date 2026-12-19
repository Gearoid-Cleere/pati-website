const chapters = [
  {
    number: "1",
    label: "Foundations",
    modules: [
      {
        number: "01",
        title: "The Age of Technology",
        description:
          "Understanding the world our children are growing up in, and how technology is shaping childhood. This module sets the context parents need before making everyday decisions.",
      },
      {
        number: "02",
        title: "Boundaries",
        description:
          "Creating practical and sustainable boundaries at home. How to set limits around technology that families can understand and keep to.",
      },
    ],
  },
  {
    number: "2",
    label: "Digital worlds",
    modules: [
      {
        number: "03",
        title: "Gaming",
        description:
          "Understanding gaming and developing a balanced approach — including how to think about time, content and family limits.",
      },
      {
        number: "04",
        title: "Pornography",
        description:
          "Helping parents navigate difficult conversations and online exposure, with practical ways to approach one of the most challenging topics in modern parenting.",
      },
    ],
  },
  {
    number: "3",
    label: "Social pressures",
    modules: [
      {
        number: "05",
        title: "Bullying",
        description:
          "Understanding and responding to bullying in a connected world. How it can show up online, how it differs from traditional bullying, and how parents can support their child.",
      },
      {
        number: "06",
        title: "Social Media & Anxiety",
        description:
          "Exploring the relationship between social media, pressure and wellbeing, and how online life can shape confidence, comparison and everyday mood.",
      },
    ],
  },
  {
    number: "4",
    label: "Family practice",
    modules: [
      {
        number: "07",
        title: "Technology & Devices",
        description:
          "Making informed decisions about devices and their use — including when to introduce them, how they are used at home, and the choices that matter most.",
      },
      {
        number: "08",
        title: "Thriving as a Family",
        description:
          "Bringing the learning together to support healthier family life, with practical approaches that support connection, wellbeing and a more balanced relationship with technology.",
      },
    ],
  },
]

export function ProgrammeModules() {
  return (
    <section
      id="modules"
      aria-labelledby="tech-savvy-modules-heading"
      className="scroll-mt-24 bg-background py-8 lg:py-14 xl:py-[4.5rem]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          THE PROGRAMME
        </p>
        <h2
          id="tech-savvy-modules-heading"
          className="mt-3 max-w-3xl text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Eight modules. Four connected parts.
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          The programme moves from understanding the digital environment to practical decisions,
          difficult online challenges and healthier family life.
        </p>
        <ol className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-8">
          {chapters.map((chapter, index) => (
            <li key={chapter.number} className="relative min-w-0">
              <article className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/20 bg-card p-4 sm:p-5">
                <p className="text-sm font-medium tracking-[0.14em] text-primary">
                  Chapter {chapter.number}
                </p>
                <h3 className="mt-0.5 font-serif text-2xl font-medium tracking-tight text-foreground">
                  {chapter.label}
                </h3>
                <ol className="mt-4 divide-y divide-border/70">
                  {chapter.modules.map((module) => (
                    <li key={module.number} className="min-w-0 py-3 first:pt-0 last:pb-0">
                      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                          Module {module.number}
                        </p>
                        <h4 className="font-serif text-xl font-medium tracking-tight text-foreground">
                          {module.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                        {module.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </article>
              {index % 2 === 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-full top-1/2 hidden h-px w-6 -translate-y-1/2 bg-primary/30 lg:block"
                />
              ) : null}
              {index < 2 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-full hidden h-6 w-px -translate-x-1/2 bg-primary/30 lg:block"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
